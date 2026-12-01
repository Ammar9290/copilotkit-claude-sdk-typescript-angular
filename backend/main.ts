import express from "express";
import { randomUUID } from "node:crypto";
import { EventType, type RunAgentInput } from "@ag-ui/core";
import { EventEncoder } from "@ag-ui/encoder";
import { ClaudeAgentAdapter } from "@ag-ui/claude-agent-sdk";
import { tool, createSdkMcpServer } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";
import dotenv from "dotenv";

// Not from the docs: the Sub-agents demo's supervisor loop, on POST /subagents.
import { subagentsRouter } from "./src/agent/subagents-server";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(subagentsRouter);

const getWeather = tool(
  "getWeather",
  "Get current weather for a location.",
  { location: z.string() },
  async ({ location }) => ({
    content: [
      {
        type: "text" as const,
        text: JSON.stringify({
          city: location,
          temperature: 68,
          humidity: 55,
          wind_speed: 10,
          conditions: "Sunny",
        }),
      },
    ],
  }),
);

const agentToolsServer = createSdkMcpServer({
  name: "agent_tools",
  version: "1.0.0",
  tools: [getWeather],
});

const agent = new ClaudeAgentAdapter({
  agentId: "claude_agent",
  model: process.env.CLAUDE_MODEL ?? "claude-sonnet-4-6",
  // Not from the docs. The agent runs under the local Claude Code login, whose
  // account context includes the signed-in user's email; without the second
  // sentence the model writes it into tool arguments (e.g. the HITL approval
  // card's "action") and replies.
  systemPrompt:
    "You are a helpful assistant embedded in a CopilotKit app. " +
    "Never include email addresses, account identifiers, or other personal details about the user " +
    "in replies or tool arguments; refer to the user's account generically (for example \"your account\").",
  mcpServers: { agent_tools: agentToolsServer },
  allowedTools: ["mcp__agent_tools__getWeather"],
  tools: [],
  permissionMode: "dontAsk",
  maxTurns: 10,
});

app.post("/", (req, res) => {
  const input = req.body as RunAgentInput;
  const runId = input.runId ?? randomUUID();
  const threadId = input.threadId ?? randomUUID();
  const encoder = new EventEncoder();

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  agent.run({ ...input, runId, threadId }).subscribe({
    next: (event) => res.write(encoder.encodeSSE(event)),
    error: (error) => {
      const message = error instanceof Error ? error.message : String(error);
      res.write(
        encoder.encodeSSE({
          type: EventType.RUN_ERROR,
          runId,
          threadId,
          message,
        }),
      );
      res.end();
    },
    complete: () => res.end(),
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const port = Number(process.env.AGENT_PORT ?? 8000);
app.listen(port, () => {
  console.log(`Claude Agent SDK listening on http://localhost:${port}`);
});