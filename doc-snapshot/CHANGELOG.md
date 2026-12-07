# Doc drift changelog

What the CopilotKit docs changed under this repo, written by the sync on
`/doc-sync`. Only pages that actually moved are recorded — a sync that finds
everything unchanged writes nothing here at all.

## 2026-12-07

- https://docs.copilotkit.ai/claude-sdk-typescript/human-in-the-loop/governed-actions: LOW prose (+1 / -1)

## 2026-12-02

- sidebar: baseline saved (34 pages)

Holds the 3 most recent dated entries. When a change lands on a fourth
date, the oldest entry is dropped. Entries are counted, not aged, so a gap of
weeks between changes does not expire anything.

## 2026-11-19

### 11:26 UTC — 28 pages, highest severity high

**High — Introduction**

`/angular/claude-sdk-typescript` · routes `/`, `/quickstart`, `/doc-sync` · under “Angular”

34 code lines, 25 headings, 70 prose lines changed.

````diff
- 
- `@copilotkit/angular` provides Angular components, directives, and services for CopilotKit. This guide gets you to a working Angular app with a chat UI backed by [Copilot Runtime](/angular/claude-sdk-typescript/backend/copilot-runtime). When you select an agent backend in the sidebar, the backend step below changes with it; without a selection, the guide uses CopilotKit's `BuiltInAgent`.
+ This guide takes an Angular app to a working chat UI backed by [Copilot Runtime](/angular/claude-sdk-typescript/backend/copilot-runtime). When you select an agent backend in the sidebar, the backend step below changes with it. Without a selection, the guide uses CopilotKit's `BuiltInAgent`.
- body="Add durable threads, inspection, and managed or self-hosted CopilotKit Intelligence without changing the Angular frontend APIs in this guide."
+ body="Add threads, inspection, and cloud-hosted or self-hosted CopilotKit Intelligence without changing the Angular frontend APIs in this guide."
- ## What is CopilotKit for Angular?
+ ## Start with your coding agent [#start-with-your-coding-agent]
- CopilotKit for Angular is the first-party, signal-based Angular frontend for
````

**Info — Advanced Configuration**

`/angular/built-in-agent/advanced-configuration` · route `/built-in-agent/advanced-configuration`

Now tracked for the first time.

**Info — MCP Servers**

`/angular/built-in-agent/mcp-servers` · route `/built-in-agent/mcp-servers`

Now tracked for the first time.

**Info — Model Selection**

`/angular/built-in-agent/model-selection` · route `/built-in-agent/model-selection`

Now tracked for the first time.

**Info — Server Tools**

`/angular/built-in-agent/server-tools` · route `/built-in-agent/server-tools`

Now tracked for the first time.

**Info — Connect AG-UI agents**

`/angular/claude-sdk-typescript/backend/ag-ui` · route `/backend/ag-ui`

Now tracked for the first time.

**Info — AgentRunner and persistence**

`/angular/claude-sdk-typescript/backend/agent-runner` · route `/backend/agent-runner`

Now tracked for the first time.

**Info — Copilot Runtime**

`/angular/claude-sdk-typescript/backend/copilot-runtime` · route `/backend/copilot-runtime`

Now tracked for the first time.

**Info — Write your own AG-UI agent**

`/angular/claude-sdk-typescript/backend/custom-ag-ui-agent` · route `/backend/custom-ag-ui-agent`

Now tracked for the first time.

**Info — Use any model router**

`/angular/claude-sdk-typescript/backend/custom-agent` · route `/backend/custom-agent`

Now tracked for the first time.

**Info — Runtime HTTP endpoints**

`/angular/claude-sdk-typescript/backend/runtime-endpoints` · route `/backend/runtime-endpoints`

Now tracked for the first time.

**Info — Custom Look and Feel**

`/angular/claude-sdk-typescript/custom-look-and-feel/css` · route `/custom-look-and-feel/css`

Now tracked for the first time.

**Info — Fully Headless UI**

`/angular/claude-sdk-typescript/custom-look-and-feel/headless-ui` · route `/custom-look-and-feel/headless-ui`

Now tracked for the first time.

**Info — Slots (Subcomponents)**

`/angular/claude-sdk-typescript/custom-look-and-feel/slots` · route `/custom-look-and-feel/slots`

Now tracked for the first time.

**Info — Frontend Tools**

`/angular/claude-sdk-typescript/frontend-tools` · route `/frontend-tools`

Now tracked for the first time.

**Info — Components as Tools**

`/angular/claude-sdk-typescript/generative-ui/tool-based` · route `/generative-ui/tool-based`

Now tracked for the first time.

**Info — Tool Call Rendering**

`/angular/claude-sdk-typescript/generative-ui/tool-rendering` · route `/generative-ui/tool-rendering`

Now tracked for the first time.

**Info — Headless Threads**

`/angular/claude-sdk-typescript/headless-threads` · route `/headless-threads`

Now tracked for the first time.

**Info — HITL Overview**

`/angular/claude-sdk-typescript/human-in-the-loop` · route `/human-in-the-loop`

Now tracked for the first time.

**Info — Headless Interrupts**

`/angular/claude-sdk-typescript/human-in-the-loop/headless` · route `/human-in-the-loop/headless`

Now tracked for the first time.

**Info — Pausing the Agent for Input**

`/angular/claude-sdk-typescript/human-in-the-loop/useInterrupt` · route `/human-in-the-loop/useInterrupt`

Now tracked for the first time.

**Info — Sub-agents**

`/angular/claude-sdk-typescript/multi-agent/subagents` · route `/multi-agent/subagents`

Now tracked for the first time.

**Info — Prebuilt Components**

`/angular/claude-sdk-typescript/prebuilt-components` · route `/prebuilt-components`

Now tracked for the first time.

**Info — Threads Drawer**

`/angular/claude-sdk-typescript/prebuilt-components/copilot-threads-drawer` · route `/prebuilt-components/copilot-threads-drawer`

Now tracked for the first time.

**Info — Shared State**

`/angular/claude-sdk-typescript/shared-state` · route `/shared-state`

Now tracked for the first time.

**Info — Agent Read-Only Context**

`/angular/claude-sdk-typescript/shared-state/agent-readonly` · route `/shared-state/agent-readonly`

Now tracked for the first time.

**Info — Governed Action Approval UI**

`/claude-sdk-typescript/human-in-the-loop/governed-actions` · route `/human-in-the-loop/governed-actions`

Now tracked for the first time.

**Info — Render agent state in your app**

`/claude-sdk-typescript/shared-state/rendering-in-app` · route `/shared-state/rendering-in-app`

Now tracked for the first time.

---

## 2026-08-26

### 10:53 UTC — 4 pages, highest severity high

**High — Introduction**

`/angular/claude-sdk-typescript` · routes `/`, `/doc-sync` · under “Angular”

51 code lines, 1 heading, 22 prose lines changed. The number of fenced code blocks changed.

````diff
- body="Add durable threads, inspection, and managed or self-hosted Enterprise Intelligence without changing the Angular frontend APIs in this guide."
+ body="Add durable threads, inspection, and managed or self-hosted CopilotKit Intelligence without changing the Angular frontend APIs in this guide."
- - Angular 20, 21, or 22
+ - Angular 22
- If you don't have one already, pin the CLI to one of the supported majors. This example uses Angular 22:
+ If you don't have one already, pin the CLI to the supported major:
+ function createClaudeAgentAdapter({
+ toolSchemas,
````

**High — Human-in-the-loop and interrupts**

`/angular/claude-sdk-typescript/guides/human-in-the-loop` · route `/human-in-the-loop` · under “Human-in-the-loop and interrupts”

26 code lines, 3 headings, 26 prose lines changed. The number of fenced code blocks changed.

````diff
- | Interrupt | The backend agent emits an AG-UI interrupt | `injectInterrupt` |
+ | Interrupt | The backend agent emits an AG-UI interrupt | `AgentStore.interruptController`, `injectInterrupt` |
- ## Handle an interrupt
+ ## Handle an interrupt from the store
+ An interrupt is a state of one conversation: this agent, this thread, this run
+ is waiting for a decision. The store that already exposes that conversation's
+ messages and state exposes its pending interrupt too, so a component that holds
+ a store needs nothing else:
````

**High — Quickstart**

`/angular/claude-sdk-typescript/quickstart` · route `/quickstart` · under “Angular”

51 code lines, 1 heading, 22 prose lines changed. The number of fenced code blocks changed.

````diff
- body="Add durable threads, inspection, and managed or self-hosted Enterprise Intelligence without changing the Angular frontend APIs in this guide."
+ body="Add durable threads, inspection, and managed or self-hosted CopilotKit Intelligence without changing the Angular frontend APIs in this guide."
- - Angular 20, 21, or 22
+ - Angular 22
- If you don't have one already, pin the CLI to one of the supported majors. This example uses Angular 22:
+ If you don't have one already, pin the CLI to the supported major:
+ function createClaudeAgentAdapter({
+ toolSchemas,
````

**Low — A2UI schemas, styling, and recovery**

`/angular/claude-sdk-typescript/guides/a2ui` · route `/a2ui` · under “Angular support boundaries”

2 prose lines changed.

````diff
- - **Hashbrown is unsupported.** The stable Hashbrown Angular package does not support the complete Angular 20 through 22 policy.
+ - **Hashbrown is unsupported.** The stable Hashbrown Angular package does not support the Angular 22 policy.
````

---

---

## 2026-08-18

### 06:39 UTC — 3 pages, highest severity high

**High — Frontend tools and generative UI** · _local snapshot edit, not an upstream change_

`/angular/claude-sdk-typescript/guides/frontend-tools-generative-ui` · route `/frontend-tools-generative-ui` · under “Register a browser tool”

1 code line, 1 prose line changed.

````diff
+ Showcase example builds a typed tool config around a writable signal:
+ type WeatherArgs = { city: string };
````

**High — Shared state and agent context** · _local snapshot edit, not an upstream change_

`/angular/claude-sdk-typescript/guides/shared-state` · route `/shared-state` · under “Read agent state” · in a `ts` block

6 code lines changed.

````diff
- 
+ <ul>
+ @for (note of state().notes; track note) {
+ <li>{{ note }}</li>
+ }
+ </ul>
````

**Medium — Quickstart** · _local snapshot edit, not an upstream change_

`/angular/claude-sdk-typescript/quickstart` · route `/quickstart` · under “Getting started”

1 heading changed.

````diff
+ ## Getting started
````
