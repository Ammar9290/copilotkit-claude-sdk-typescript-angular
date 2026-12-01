/**
 * NOT VERBATIM — the Sub-agents page's Angular excerpt is a class-body
 * fragment (kept as published in `doc-excerpts/subagents/`). This file keeps
 * its shape — `injectAgentStore` → `computed(readDelegations(...))` → one
 * `registerRenderToolCall(subAgentRendererConfig(name))` per sub-agent — and
 * supplies what the page leaves out: `SubAgentName`, the `Delegation` record,
 * `readDelegations`, `subAgentRendererConfig`, the renderer component and a
 * template. `this.feature` / `this.agentId` from the Showcase become the fixed
 * `subagents` agent.
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/multi-agent/subagents
 */
import { Component, computed, input } from '@angular/core';
import {
  type AngularToolCall,
  injectAgentStore,
  registerRenderToolCall,
  type ToolRenderer,
} from '@copilotkit/angular';
import { z } from 'zod';

export type SubAgentName = 'research_agent' | 'writing_agent' | 'critique_agent';

/** One entry of the `delegations` state slot, as backend/src/agent/subagents-server.ts writes it. */
export interface Delegation {
  id: string;
  name: SubAgentName;
  task: string;
  status: 'running' | 'completed' | 'failed';
  result?: string;
  error?: string;
}

const LABELS: Record<SubAgentName, string> = {
  research_agent: 'Research',
  writing_agent: 'Writing',
  critique_agent: 'Critique',
};

export function readDelegations(state: unknown): Delegation[] {
  const list = (state as { delegations?: unknown } | null | undefined)?.delegations;
  return Array.isArray(list) ? (list as Delegation[]).filter((d) => typeof d?.id === 'string') : [];
}

type DelegationArgs = { task: string };

/** Inline card for a delegation tool call in the transcript. */
@Component({
  selector: 'app-sub-agent-call',
  template: `
    @let call = toolCall();
    <div
      class="my-1 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
      data-testid="sub-agent-call"
    >
      <span class="font-medium">→ {{ label() }} sub-agent</span>
      <span class="text-slate-600">
        · {{ call.status === 'complete' ? 'done' : 'working…' }}
      </span>
      @if (call.args.task) {
        <p class="mt-1 line-clamp-2 text-slate-700">{{ call.args.task }}</p>
      }
    </div>
  `,
})
export class SubAgentCallComponent implements ToolRenderer<DelegationArgs> {
  readonly toolCall = input.required<AngularToolCall<DelegationArgs>>();
  protected readonly label = computed(
    () => LABELS[this.toolCall().name as SubAgentName] ?? this.toolCall().name,
  );
}

export function subAgentRendererConfig(name: SubAgentName) {
  return {
    name,
    args: z.object({ task: z.string() }),
    component: SubAgentCallComponent,
  };
}

/** The live delegation log: a reactive render of the `delegations` slot. */
@Component({
  selector: 'app-delegation-log',
  template: `
    <section aria-labelledby="delegation-log-title">
      <h2 id="delegation-log-title" class="font-semibold text-slate-900">
        Delegation log
        <span class="font-normal text-slate-600">({{ delegations().length }})</span>
      </h2>
      @if (delegations().length === 0) {
        <p class="mt-1 text-slate-600">
          No delegations yet. Ask for something that needs research, a draft and a critique.
        </p>
      } @else {
        <ol class="mt-2 max-h-56 space-y-2 overflow-auto pr-1" aria-live="polite">
          @for (d of delegations(); track d.id) {
            <li
              class="rounded-md border border-slate-200 bg-white px-3 py-2"
              data-testid="delegation"
              [attr.data-status]="d.status"
            >
              <p>
                <span class="font-medium">{{ labels[d.name] ?? d.name }}</span>
                <span
                  class="ml-2 rounded px-1.5 py-0.5 text-xs"
                  [class.bg-amber-100]="d.status === 'running'"
                  [class.text-amber-900]="d.status === 'running'"
                  [class.bg-emerald-100]="d.status === 'completed'"
                  [class.text-emerald-900]="d.status === 'completed'"
                  [class.bg-red-100]="d.status === 'failed'"
                  [class.text-red-900]="d.status === 'failed'"
                  >{{ d.status }}</span
                >
              </p>
              <p class="mt-1 line-clamp-2 text-slate-700">{{ d.task }}</p>
              @if (d.result) {
                <p class="mt-1 line-clamp-3 whitespace-pre-line text-slate-600">{{ d.result }}</p>
              }
              @if (d.error) {
                <p class="mt-1 text-red-800" role="alert">{{ d.error }}</p>
              }
            </li>
          }
        </ol>
      }
    </section>
  `,
})
export class DelegationLogComponent {
  private readonly agentStore = injectAgentStore('subagents');
  protected readonly delegations = computed(() => readDelegations(this.agentStore().state()));
  protected readonly labels = LABELS;

  constructor() {
    this.registerSubAgent('research_agent');
    this.registerSubAgent('writing_agent');
    this.registerSubAgent('critique_agent');
  }

  private registerSubAgent(name: SubAgentName): void {
    registerRenderToolCall(subAgentRendererConfig(name));
  }
}
