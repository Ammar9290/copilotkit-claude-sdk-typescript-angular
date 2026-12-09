# Findings: CopilotKit docs, Claude Agent SDK (TypeScript) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/claude-sdk-typescript (Angular pages), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.92.0 (`@copilotkit/core` 1.92.0), `@ag-ui/client` 1.0.5, `@angular/core` 22.3.2 · `@ag-ui/claude-agent-sdk` 0.0.9, `@anthropic-ai/claude-agent-sdk` 0.3.306, model `claude-sonnet-4-6` (Built-in Agent pages' OpenAI snippets: `openai:gpt-6-luna`) · Node 24.19.0, npm 11 · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-11-19). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Render agent state in your app](https://docs.copilotkit.ai/claude-sdk-typescript/shared-state/rendering-in-app)
**#1 The Angular sidebar links a React-only page.**
- **Doc:** Shared State → "Render agent state in your app" has no Angular variant; it opens the framework-neutral page, whose frontend code is React (`@copilotkit/react-core/v2` hooks).
- **Result:** nothing an Angular reader can run. The code is stored verbatim in `frontend/doc-code/shared-state-rendering-in-app/`, not mounted.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/claude-sdk-typescript/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/angular/claude-sdk-typescript/human-in-the-loop/headless)
**#2 No documented Claude Agent SDK setup emits an interrupt, so both interrupt UIs stay idle.**
- **Doc:** a typed `injectInterrupt` controller (useInterrupt) and the `interruptController` on `injectAgentStore("ticketing")` (headless) that resolve or cancel a pending backend interrupt.
- **Result:** both mount and listen, but no AG-UI interrupt ever arrives from the Claude Agent SDK backend, so nothing renders.

### [Governed Action Approval UI](https://docs.copilotkit.ai/claude-sdk-typescript/human-in-the-loop/governed-actions)
**#3 The Angular sidebar links a React-only page whose backend is LangGraph Python.**
- **Result:** nothing to run with Angular + Claude Agent SDK. Stored verbatim in `frontend/doc-code/human-in-the-loop-governed-actions/`, not mounted.

### [Sub-Agents](https://docs.copilotkit.ai/angular/claude-sdk-typescript/multi-agent/subagents)
**#4 No delegation is logged: the supervisor never runs a sub-agent.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [Components and surfaces](https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components)
**#5 The Angular tab's runtime (`server.ts`) never serves a run: it crashes on start in an Angular app, and run as ESM every run fails on a missing `threadId`.**
- **Doc:** step 2, Angular tab: "Start it with `npx tsx server.ts`"; the factory calls `chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts, tools, abortController })` from `@tanstack/ai`, with no `threadId`. Page reached from the React sidebar (Generative UI); built in `frontend-genui/` from the Angular tab.
- **Error:** in an `ng new` app (its `package.json` has no `"type": "module"`), `npx tsx server.ts` exits with `ERR_PACKAGE_PATH_NOT_EXPORTED: No "exports" main defined in node_modules/@tanstack/ai/package.json` (ESM-only package loaded as CommonJS). Run as ESM (a `.mts` copy, not kept), every run ends with `RUN_ERROR: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` (`@tanstack/ai` 1.11.0).
- **Result:** "Compare the Starter, Team, and Enterprise plans in a table" gets no reply (`POST :8542/api/copilotkit net::ERR_CONNECTION_REFUSED`); no table renders. Probe failed 2/2 (2026-12-08).

### [Surfaces](https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/surfaces)
**#6 The agent says it shows the shoes, but nothing renders in the page's `featured` target.**
- **Doc:** Angular tab: a `featured` page target the agent fills with a `ProductGrid` of `ProductCard`s; the catalog's `ProductCard` copies its values "from a product of a tool result", but the page gives the agent no product tool or data.
- **Result:** "show me cheap running shoes" gets the reply "Here are the most affordable running shoes from our lineup!" and no surface in `featured` (`[data-generative-ui-surface]` never appears). CI probe failed 2/2 and the recording failed (2026-12-08); local probes had passed 4 of 6 (new break, confirmed by two probe runs).

## Minor notes

- [Components and surfaces](https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components) (#5): the optional `npm install chart.js maplibre-gl lucide` installs lucide 1.x, but `@copilotkit/angular` 0.7.0 wants the peer `lucide@^0.525.0`; every later `npm install` / `npm ci` stops on ERESOLVE (harness: `frontend-genui/.npmrc` legacy-peer-deps).
- Quickstart: the backend step's `claude-agent-sdk-adapter.ts` excerpt references `buildBackendToolServer`, `normalizeClaudeAgentSdkModel`, `Emit` and `ExecuteTool`, which the page never defines; the agent process is `backend/main.ts`.
- Frontend Tools: the snippet uses `BackgroundToolArgs` and `resolveGradient` with no imports or definitions; ADDED stand-ins in `frontend/src/app/features/frontend-tools/tool-feature-model.ts`.
- Tool Call Rendering: the frontend-tool handler fetches `/api/weather?city=`, which the page never defines; ADDED a harness stub endpoint in `frontend/src/server.ts` (the Angular SSR server `ng serve` routes through) returning plain weather text.
- Sub-Agents: the page gives prompts and tool schemas but not the supervisor run loop or the Angular helpers (`readDelegations`, `subAgentRendererConfig`, `SubAgentName`); harness-authored versions run the demo.
- Headless Threads: `select()` only logs the id, as published, so picking a thread does not reopen it.
