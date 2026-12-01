/**
 * NOT FROM THE DOCS — the run loop the Sub-agents page refers to but never
 * shows ("the run loop in `agent_server.ts` runs the matching sub-agent
 * synchronously, records the delegation into shared agent state, and returns
 * the sub-agent's output as a tool_result").
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/multi-agent/subagents
 *
 * What comes from the page, imported unchanged from `subagents-prompts.ts`:
 * the four system prompts, SUBAGENT_SYSTEM_BY_NAME and SUBAGENT_TOOL_SCHEMAS.
 * Everything in this file is this harness's own code, written to the
 * behaviour the page describes:
 *
 *   1. The supervisor runs on the Anthropic Messages API with one delegation
 *      tool per sub-agent (the page's schemas are Messages API tool schemas,
 *      not Claude Agent SDK `tool()` definitions, so this is a plain manual
 *      tool loop rather than a ClaudeAgentAdapter).
 *   2. Each delegation runs the matching sub-agent as one isolated Messages
 *      API call with its own system prompt — no shared memory or tools.
 *   3. Every delegation is recorded in a `delegations` slot of shared state,
 *      with a stable `id` (the tool_use id) and merged by that id, as the
 *      page's callout requires. Each change goes out as a STATE_DELTA that
 *      replaces `/delegations`.
 *   4. The sub-agent's output goes back to the supervisor as the tool_result,
 *      shaped `{status, result?, error?}` as the schemas promise.
 *
 * Mounted on POST /subagents by main.ts; registered in the runtime as the
 * `subagents` agent.
 */

import Anthropic from "@anthropic-ai/sdk";
import { EventType, type BaseEvent, type Message, type RunAgentInput } from "@ag-ui/core";
import { EventEncoder } from "@ag-ui/encoder";
import { Router } from "express";
import { randomUUID } from "node:crypto";

import {
  SUBAGENT_SYSTEM_BY_NAME,
  SUBAGENT_TOOL_SCHEMAS,
  SUPERVISOR_SYSTEM_PROMPT,
  type SubAgentName,
} from "./subagents-prompts";

/** Shape of one entry in the `delegations` state slot (the page never defines it). */
export interface Delegation {
  id: string;
  name: SubAgentName;
  task: string;
  status: "running" | "completed" | "failed";
  result?: string;
  error?: string;
}

const MODEL = process.env.SUBAGENTS_MODEL ?? "claude-opus-5-5";
const MAX_SUPERVISOR_TURNS = 10;
const FALLBACK_BETA = "server-side-fallback-2026-07-01";

// Created on first use: main.ts loads backend/.env with dotenv.config() after its
// imports run, so a module-level `new Anthropic()` would miss ANTHROPIC_API_KEY.
let anthropic: Anthropic | undefined;
const api = () => (anthropic ??= new Anthropic());

const isSubAgent = (name: string): name is SubAgentName => name in SUBAGENT_SYSTEM_BY_NAME;

/** AG-UI history → Messages API turns: text only, alternating, starting with a user turn. */
function toAnthropicMessages(messages: Message[]): Anthropic.Beta.BetaMessageParam[] {
  const out: Anthropic.Beta.BetaMessageParam[] = [];
  for (const m of messages) {
    if (m.role !== "user" && m.role !== "assistant") continue;
    const text = typeof m.content === "string" ? m.content.trim() : "";
    if (!text) continue;
    const last = out[out.length - 1];
    if (last && last.role === m.role && typeof last.content === "string") {
      last.content = `${last.content}\n\n${text}`;
    } else {
      out.push({ role: m.role, content: text });
    }
  }
  while (out.length && out[0].role !== "user") out.shift();
  return out;
}

/** Previous delegations from the client's copy of state, so a continued thread keeps its log. */
function priorDelegations(state: unknown): Delegation[] {
  const list = (state as { delegations?: unknown } | null)?.delegations;
  return Array.isArray(list) ? (list as Delegation[]).filter((d) => d && typeof d.id === "string") : [];
}

function textOf(content: Anthropic.Beta.BetaContentBlock[]): string {
  return content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
}

/** One isolated sub-agent call: its own system prompt, the task, nothing else. */
async function runSubAgent(name: SubAgentName, task: string): Promise<string> {
  const response = await api().beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: [FALLBACK_BETA],
    fallbacks: "default",
    output_config: { effort: "low" },
    system: SUBAGENT_SYSTEM_BY_NAME[name],
    messages: [{ role: "user", content: task }],
  });
  if (response.stop_reason === "refusal") throw new Error("the sub-agent declined this task");
  const text = textOf(response.content);
  if (!text) throw new Error(`the sub-agent returned no text (stop_reason: ${response.stop_reason})`);
  return text;
}

async function runSupervisor(input: RunAgentInput, emit: (event: BaseEvent) => void): Promise<void> {
  const { threadId, runId } = input;
  const delegations = new Map(priorDelegations(input.state).map((d) => [d.id, d]));
  const publish = () =>
    emit({
      type: EventType.STATE_DELTA,
      delta: [{ op: "replace", path: "/delegations", value: [...delegations.values()] }],
    } as BaseEvent);

  emit({ type: EventType.RUN_STARTED, threadId, runId } as BaseEvent);
  emit({
    type: EventType.STATE_SNAPSHOT,
    snapshot: { ...(input.state ?? {}), delegations: [...delegations.values()] },
  } as BaseEvent);

  const messages = toAnthropicMessages(input.messages);
  if (!messages.length) throw new Error("no user message to answer");

  for (let turn = 0; turn < MAX_SUPERVISOR_TURNS; turn++) {
    const response = await api().beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: [FALLBACK_BETA],
      fallbacks: "default",
      system: SUPERVISOR_SYSTEM_PROMPT,
      tools: SUBAGENT_TOOL_SCHEMAS,
      messages,
    });

    if (response.stop_reason === "refusal") {
      throw new Error("the supervisor declined this request");
    }

    const text = textOf(response.content);
    if (text) {
      const messageId = randomUUID();
      emit({ type: EventType.TEXT_MESSAGE_START, messageId, role: "assistant" } as BaseEvent);
      emit({ type: EventType.TEXT_MESSAGE_CONTENT, messageId, delta: text } as BaseEvent);
      emit({ type: EventType.TEXT_MESSAGE_END, messageId } as BaseEvent);
    }

    // Pass the full content back unchanged (thinking blocks included).
    messages.push({ role: "assistant", content: response.content });

    if (response.stop_reason === "pause_turn") continue;
    if (response.stop_reason !== "tool_use") {
      emit({ type: EventType.RUN_FINISHED, threadId, runId } as BaseEvent);
      return;
    }

    const toolUses = response.content.filter(
      (b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use",
    );
    const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];

    for (const call of toolUses) {
      const task = String((call.input as { task?: unknown })?.task ?? "");
      const parentMessageId = randomUUID();
      emit({
        type: EventType.TOOL_CALL_START,
        toolCallId: call.id,
        toolCallName: call.name,
        parentMessageId,
      } as BaseEvent);
      emit({ type: EventType.TOOL_CALL_ARGS, toolCallId: call.id, delta: JSON.stringify(call.input) } as BaseEvent);
      emit({ type: EventType.TOOL_CALL_END, toolCallId: call.id } as BaseEvent);

      let payload: { status: "completed" | "failed"; result?: string; error?: string };
      if (!isSubAgent(call.name)) {
        payload = { status: "failed", error: `unknown sub-agent "${call.name}"` };
      } else {
        delegations.set(call.id, { id: call.id, name: call.name, task, status: "running" });
        publish();
        try {
          const result = await runSubAgent(call.name, task);
          delegations.set(call.id, { id: call.id, name: call.name, task, status: "completed", result });
          payload = { status: "completed", result };
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          delegations.set(call.id, { id: call.id, name: call.name, task, status: "failed", error: message });
          payload = { status: "failed", error: message };
        }
        publish();
      }

      const content = JSON.stringify(payload);
      emit({
        type: EventType.TOOL_CALL_RESULT,
        messageId: randomUUID(),
        toolCallId: call.id,
        content,
        role: "tool",
      } as BaseEvent);
      results.push({ type: "tool_result", tool_use_id: call.id, content });
    }

    // All results for this turn in one user message.
    messages.push({ role: "user", content: results });
  }

  throw new Error(`supervisor did not finish within ${MAX_SUPERVISOR_TURNS} turns`);
}

export const subagentsRouter = Router();

subagentsRouter.post("/subagents", (req, res) => {
  const body = req.body as RunAgentInput;
  const input: RunAgentInput = {
    ...body,
    runId: body.runId ?? randomUUID(),
    threadId: body.threadId ?? randomUUID(),
    messages: body.messages ?? [],
  };
  const encoder = new EventEncoder();

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const emit = (event: BaseEvent) => res.write(encoder.encodeSSE(event));

  runSupervisor(input, emit)
    .catch((error: unknown) => {
      const message = error instanceof Anthropic.APIError
        ? `Anthropic API error ${error.status ?? ""}: ${error.message}`
        : error instanceof Error
          ? error.message
          : String(error);
      emit({ type: EventType.RUN_ERROR, message } as BaseEvent);
    })
    .finally(() => res.end());
});
