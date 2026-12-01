# CopilotKit + Claude Agent SDK (TypeScript) — Angular Test Harness

A navigable, working test harness for the Angular section of the CopilotKit Claude Agent SDK TypeScript documentation — each guide is a route that actually runs the thing it describes.

Tracks: **<https://docs.copilotkit.ai/angular/claude-sdk-typescript>**

| | |
|---|---|
| **Frontend** | Angular 22.1 · TypeScript 6.0 · Tailwind 4 · zoneless · port **4200** |
| **Runtime** | Copilot Runtime v2 Node listener · port **8200** |
| **Backend** | Claude Agent SDK TypeScript agent · Express 5 over AG-UI · port **8000** |
| **CopilotKit packages** | `@copilotkit/angular` 0.3.1 · `@copilotkit/runtime` 1.67.1 |
| **AG-UI packages** | `@ag-ui/client` 0.0.57 (runtime) · `@ag-ui/claude-agent-sdk` 0.0.3 (agent) |
| **Claude packages** | `@anthropic-ai/claude-agent-sdk` 0.2.141 · `@anthropic-ai/sdk` 0.116.0 |
| **Model** | `claude-sonnet-4-6` via `ClaudeAgentAdapter` |

---

## Architecture

Three processes, not two.

```
Browser (Angular 22, zoneless)
  │  @copilotkit/angular — provideCopilotKit, <copilot-chat>, signal APIs
  │  POST http://localhost:8200/api/copilotkit
  ▼
Copilot Runtime  ·  localhost:8200        ← Node, frontend/server.ts
  │  agents: { default, support, ticketing, research-agent } → new HttpAgent({ url })
  │          { echo } → new EchoAgent()  (in-process, lib/echo-agent.ts)
  │  a2ui: {}  → A2UIMiddleware · intelligence → CopilotKitIntelligence
  │  POST http://localhost:8000/          ← AG-UI over SSE
  ▼
Claude Agent SDK agent  ·  localhost:8000 ← TypeScript / Express, backend/main.ts
  │  new ClaudeAgentAdapter({...}).run(input) on POST "/"
  ▼
Model  (claude-sonnet-4-6)
```

- **Why the runtime is its own process.** Unlike the React/Next quickstart — where the runtime lives inside the Next app as an API route — Angular has no server route to host it, so the Copilot Runtime runs as a standalone Node process.
- **Why five agent ids.** `default`, `support`, `ticketing` and `research-agent` all resolve to the same Claude Agent SDK TypeScript process. `default` is what the prebuilt components use with no configuration; the other three exist only because doc snippets name them (`agentId="support"`, `injectAgentStore("ticketing")`, `injectAgentStore("research-agent")`), and the frontend can only address an agent by its runtime key. `echo` is the in-process `EchoAgent` from *Write your own AG-UI agent*.
- **The model key never reaches the browser**, and never reaches the runtime either. Only the Claude Agent SDK process holds it.
- **The binding is the generic `HttpAgent`.** `ClaudeAgentAdapter` streams plain AG-UI events over a single Express `POST /`, so there is no Claude-specific server-side wrapper to import into the runtime.

---

## Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| Node.js | 22+ (built on 24.16.0) | The Angular quickstart specifies Node 22. |
| npm | 10+ (built on 12.0.1) | Or pnpm/yarn. |
| Angular CLI | 20, 21, or 22 (built on 22.1.3) | `@copilotkit/angular` supports these three majors only. |
| Anthropic API key | — | **Required.** The agent cannot answer without one. |
| CopilotKit license key | — | **Optional.** Only affects the Threads and Memory routes. |

`@angular/cdk` must share your Angular major version. If you hit a peer-dependency error, pin it explicitly (`@angular/cdk@^22` on Angular 22).

---

## Setup

**1. Install the agent's dependencies**

```bash
cd backend && npm install && cd ..
```

**2. Install the frontend's dependencies**

```bash
cd frontend && npm install && cd ..
```

**3. Provide the model key**

`backend/main.ts` calls `dotenv.config()`, so the key can live in a `backend/.env` file or in the shell that starts the agent:

```bash
# backend/.env
ANTHROPIC_API_KEY=sk-ant-...
```

### Environment variables

| Variable | Read by | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | agent (`backend/`) | **Required.** The model key, read by the Claude Agent SDK. |
| `CLAUDE_MODEL` | agent (`backend/`) | Model id. Defaults to `claude-sonnet-4-6`. |
| `AGENT_PORT` | agent (`backend/`) | Agent port. Defaults to `8000`. |
| `CLAUDE_AGENT_URL` | runtime (`frontend/`) | Where the runtime finds the agent. Defaults to `http://localhost:8000/`. |
| `PORT` | runtime (`frontend/`) | Runtime port. Defaults to `8200`. |
| `COPILOTKIT_TELEMETRY_DISABLED` | runtime (`frontend/`) | Opt out of anonymous runtime telemetry. |

> The Angular app's `runtimeUrl` is hardcoded to `http://localhost:8200/api/copilotkit` in `frontend/src/app/app.config.ts`, following the quickstart. If you change `PORT`, change that too. If you change `AGENT_PORT`, set `CLAUDE_AGENT_URL` to match.

---

## Running the project

Two terminals. The agent gets its own; the runtime and the Angular dev server share one.

**Terminal 1 — the Claude Agent SDK agent:**

```bash
cd backend
npx tsx main.ts
```

There is no `start` script in `backend/package.json`; `tsx` is a devDependency and is invoked directly. Success looks like:

```
Claude Agent SDK listening on http://localhost:8000
```

**Terminal 2 — the runtime and the app together:**

```bash
cd frontend
npm run dev
```

`dev` runs the Copilot Runtime and `ng serve` side by side under `concurrently`, each line prefixed with the process that wrote it. Success looks like:

```
[runtime] Copilot Runtime listening at http://localhost:8200/api/copilotkit
[runtime] Claude Agent SDK TypeScript agent: http://localhost:8000/
[angular]   ➜  Local:   http://localhost:4200/
```

Ctrl-C stops both. `--kill-others` means a crash in either takes the other down rather than leaving half a stack running — better than a chat that silently can't reach anything.

To run them separately, with independent restarts, the underlying scripts are still there:

```bash
npm run runtime   # Copilot Runtime only, :8200
npm start         # Angular dev server only, :4200
```

Open **<http://localhost:4200>**.

### Verifying the stack

The Introduction route (`/`) probes both backends and shows a live connection panel — check it first if anything misbehaves. Two green dots means both processes are up.

The one-command check the quickstart prescribes:

```bash
curl -s http://localhost:8200/api/copilotkit/info
```

It should list `default`, `support`, `ticketing`, `research-agent` and `echo` under `agents`, with `"a2uiEnabled": true`:

```json
{"version":"1.67.1","agents":{"default":{"name":"default",...},"support":{...},"ticketing":{...},"research-agent":{...},"echo":{...}},"a2uiEnabled":true,...}
```

The agent's AG-UI endpoint answers only `POST /`, so a probing `GET http://localhost:8000/` returns **404**. That is still proof the process is listening, and the connection panel counts it as reachable. For an unambiguous 200, the agent also serves `GET /health`:

```bash
curl -s http://localhost:8000/health   # {"status":"ok"}
```

The agent sets no CORS headers, so the browser cannot read that 404 directly — the panel probes it as a `no-cors` request and treats "the server answered" as reachable. This never affects the chat itself: the browser talks to the runtime, and the runtime talks to the agent server-to-server, where CORS does not apply.

### Building for production

```bash
cd frontend
npm run build                 # → dist/frontend
npm run serve:ssr:frontend    # serve the SSR build
```

`gen:sources` runs automatically as a `prestart` / `prebuild` step. It reads the harness's real implementation files off disk into `src/app/lib/generated-sources.ts`, so the code shown on a route page is byte-identical to the code that runs. Run it by hand with `npm run gen:sources` if a source panel goes stale.

---

## What to expect

Every route shows a status badge and a link to the doc page it tests. Route paths mirror the doc slugs: `/frontend-tools` tests `docs.copilotkit.ai/angular/claude-sdk-typescript/frontend-tools`. Routes with a live feature are split in two:

| | |
|---|---|
| **`<route>`** | Pass/fail criteria, and the doc page's sections in order, each with the exact source behind it. No live chat. |
| **`<route>/demo`** | Just the running feature, no sidebar or page chrome — built for screen recording. Reached via **Open demo ↗** in the route header. |

Demo routes share the app-root provider, so demos on the same agent id continue the same conversation.

**Status meanings.** *Working* runs against the local stack. *Partial* runs, but something outside this repo limits it. *Reference* is notes and source only. *Broken* means the published code cannot run as written; it is kept verbatim, not fixed.

| Group | Route | Status | Quick check |
|---|---|---|---|
| Getting Started | `/` | Reference | Two green dots in the connection panel. |
| | `/quickstart` | Partial | The Angular steps run. The backend step's `claude-agent-sdk-adapter.ts` calls helpers the page never defines, so it is stored in `backend/` but not imported; the agent process is still `backend/main.ts`. |
| Chat | `/prebuilt-components` | Working | Inline chat answers; the popup opens from its launcher and replies inside it. |
| | `/custom-look-and-feel/css` | Working | User messages white on blue, replies dark blue on pale blue. |
| | `/custom-look-and-feel/slots` | Working | Replies render in the custom "Assistant" article. |
| | `/custom-look-and-feel/headless-ui` | Working | Message, "Agent is working…", reply — no CopilotKit chrome. |
| Threads | `/prebuilt-components/copilot-threads-drawer` | Partial · Intelligence | Lists threads with Intelligence; locked state without. |
| | `/headless-threads` | Partial · Intelligence | Thread buttons; clicking only logs the id, as published. |
| | `/frontend-tools` | Broken | Excerpt references `BackgroundToolArgs` and `resolveGradient`, never defined. |
| Generative UI · Controlled | `/generative-ui/tool-based` | Working | *Show me incident INC-4711, it is a sev1* renders the incident card. |
| | `/generative-ui/tool-rendering` | Partial | Frontend handler fetches `/api/weather`, which nothing serves; the backend's `getWeather` takes `location`, the card reads `city`. |
| Shared state | `/shared-state` | Working | Mark high priority, then ask — "high". |
| | `/shared-state/rendering-in-app` | Broken | React-only page, no Angular version. |
| | `/shared-state/agent-readonly` | Working | Agent knows "Ada" and the timezone; London button changes it. |
| Human-in-the-loop | `/human-in-the-loop` | Working | Ask for a consequential action with approval — nothing continues until you click. |
| | `/human-in-the-loop/useInterrupt` | Partial | Mounted; stays empty — the backend emits no interrupts. |
| | `/human-in-the-loop/headless` | Partial | Mounted on `ticketing`; stays empty for the same reason. |
| | `/human-in-the-loop/governed-actions` | Broken | React-only page; its agent sample is LangGraph Python. |
| Agent capabilities | `/multi-agent/subagents` | Broken | Prompts and schemas are in `backend/src/agent/`, but the run loop is not on the page; the Angular excerpt uses undefined helpers. |
| Built-in Agent | `/built-in-agent/server-tools` · `mcp-servers` · `model-selection` · `advanced-configuration` | Reference | `BuiltInAgent` snippets, stored verbatim and not registered — this harness's agent is the Claude Agent SDK backend. |
| Backend · Runtime | `/backend/copilot-runtime` | Reference | Next.js route snippets beside this repo's `server.ts`. |
| | `/backend/runtime-endpoints` | Reference | `curl -s http://localhost:8200/api/copilotkit/info`. |
| | `/backend/custom-agent` | Reference | `BuiltInAgent` factory mode, not registered. |
| | `/backend/custom-ag-ui-agent` | Working | Send *hello* to the `echo` agent — *You said: hello*. |
| | `/backend/agent-runner` | Reference | An Intelligence runtime rejects `runner`, so none can be passed here. |
| | `/backend/ag-ui` | Working | Message count and "Agent is running…" track the `research-agent` chat. |
| | `/status` | — | Every route and its status in one table. |

### Where doc code lives

| Location | What | Built? |
|---|---|---|
| `frontend/src/app/features/` | Angular doc code that is mounted and runs. Bare `register*()` calls are wrapped in a function so a component can call them from an injection context; the header comment says so. | Yes |
| `frontend/src/app/doc-excerpts/` | Angular doc code that cannot compile as published. `npm run check:doc-excerpts` (from `frontend/`) lists its errors. | No — excluded in `tsconfig.app.json` |
| `frontend/doc-code/` | Every other snippet, byte-for-byte: Next.js runtime routes, `BuiltInAgent` config, React-only pages, shell commands. | No — display only |
| `frontend/lib/` | The custom AG-UI agents (`EchoAgent` is registered as `echo`; `SupportAgent` needs a client the page leaves to you). | Runtime |
| `backend/claude-agent-sdk-adapter.ts`, `backend/src/agent/` | Claude Agent SDK snippets from the quickstart and Sub-agents pages. Not imported by `main.ts`. | No |

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Agent starts, first message errors | `ANTHROPIC_API_KEY` unset | Put it in `backend/.env` or export it in the terminal that runs the agent. |
| Chat sends, nothing streams back | Runtime or agent process down | Check the Introduction route's connection panel; `curl http://localhost:8200/api/copilotkit/info`. |
| `/info` returns nothing | Runtime not started | `npm run runtime` from `frontend/`. |
| A demo resolves no agent | Its `agentId` is not a key in `server.ts` | The frontend can only ask for keys of the runtime's `agents` map: `default`, `support`, `ticketing`, `research-agent`, `echo`. |
| A run starts, then hangs forever | The agent called a browser tool with no registered handler | Every tool the agent can call needs a matching `registerFrontendTool` / `registerHumanInTheLoop` mounted. |
| Chat renders unstyled | Missing stylesheet | `@import "@copilotkit/angular/styles.css";` must be in `frontend/src/styles.css`. |
| CORS errors from the browser | Runtime CORS off | Keep `cors: true` in `createCopilotNodeListener`. |
| Connection errors mentioning `localhost` | DNS resolving to IPv6 while the server binds IPv4 | Use `127.0.0.1` in `CLAUDE_AGENT_URL`. |
| Production build fails on size | CopilotKit pulls in markdown and syntax-highlighting deps | Budgets are already raised to 5 MB warning / 7 MB error in `angular.json`. |
| Peer-dependency error on install | `@angular/cdk` major mismatch | Install the matching major, e.g. `@angular/cdk@^22` on Angular 22. |
| Threads drawer shows a lock | Intelligence not reachable or key invalid | Expected without a valid `CPK_INTELLIGENCE_API_KEY` — not a bug. |
| Source panels say "Source not generated" | Generated map is stale | `npm run gen:sources` from `frontend/`. |

---

## Doc drift detection

`/doc-sync` keeps this repo honest about the docs it mirrors. Press **Sync docs now** (on the landing page or on `/doc-sync`) and it fetches the markdown source behind all 28 tracked doc pages, diffs each against the copy stored in `doc-snapshot/`, replaces that copy, and reports what moved — ranked by whether the change can actually break an implementation.

Doc pages are fetched by appending `.md` to their URL, which returns the authored MDX rather than the rendered HTML. Every response is checked for `text/markdown` before it is allowed near the snapshot: a URL that misses the markdown handler still answers `200` with the HTML app shell, and writing that in would destroy the baseline. A run commits all pages or none.

**Severity is decided by where the edit landed**, not how big it was:

| Level | Trigger |
|---|---|
| **High** | a changed line inside a fenced code block, a changed fence count, or a page that now 404s and is gone from the sitemap |
| **Medium** | a changed heading, changed frontmatter `title`/`description`, or prose in the same section as changed code |
| **Low** | other prose |

**Sections checked** lists every tracked page in nav order with a mark — `✓` unchanged, `!` changed, `+` stored, `✗` 404, `~` unstable, `·` not checked. Expanding a row shows the comparison: for a changed page the diff (`−` existing snapshot, `+` newly fetched), and for an unchanged one the two matching hashes, which is the evidence the check ran.

**`doc-snapshot/CHANGELOG.md`** is the record that survives a re-sync. Because syncing replaces the copy it just compared against, the run *after* a change reports nothing — so the changelog is written at the moment of discovery and never rewritten later. Only changed pages are recorded; a clean run does not touch the file. It keeps the three most recent dated entries, counted rather than aged.

**One sync date.** `syncedAt` in `doc-snapshot/manifest.json`, rewritten on every run. There is no hand-maintained date to keep in step with it.

### How it is wired on Angular

Angular has no server-action equivalent, so the boundary is plain HTTP. Everything that fetches docs or touches the snapshot lives in `frontend/src/app/lib/doc-sync/` and is imported **only** from `frontend/src/server.ts`, which exposes two endpoints:

| Endpoint | Purpose |
|---|---|
| `GET /api/doc-sync` | current manifest summary + the latest report |
| `POST /api/doc-sync/run` | runs the sync, returns the result |

They sit on the SSR server rather than the Copilot Runtime because that is the Angular app's own server: `ng serve` routes through it in development (`ssr.entry` in `angular.json`) and it ships in `dist/`, so the button works in both without a second process. The browser half is `DocSyncClient`, a root-provided service holding signals — nothing in the browser bundle imports `node:fs`, which the build verifies by never resolving those modules into `dist/browser`.

**To test it**, edit any `doc-snapshot/pages/*.md` file and press the button — a line inside a code fence for High, a `##` heading for Medium, a sentence for Low. The comparison reads the stored file itself, so nothing else needs changing. Both `/doc-sync` and the changelog label the result as a local snapshot edit rather than upstream drift.

Commit `doc-snapshot/` — `pages/`, `manifest.json` and `CHANGELOG.md` are the baseline every diff is taken against. `reports/` is gitignored.

---

## Project structure

```
claude-sdk-ts/
├── README.md
│
├── frontend/                  # Angular 22 app + the Copilot Runtime process
│   ├── AGENTS.md              # Angular style rules this repo's own code follows
│   ├── server.ts              # ★ CopilotRuntime + agents map → :8200
│   ├── lib/                   # ★ EchoAgent, SupportAgent (custom AG-UI agents)
│   ├── doc-code/              # verbatim snippets, display only
│   ├── scripts/
│   │   └── generate-sources.ts  # ★ reads real files → generated-sources.ts
│   └── src/
│       ├── styles.css         # CopilotKit stylesheet + the CSS doc step verbatim
│       └── app/
│           ├── app.config.ts        # ★ provideCopilotKit
│           ├── app.routes.ts        # generated from nav-config
│           ├── lib/
│           │   ├── nav-config.ts    # ★ single source of truth: routes, docs, status
│           │   ├── doc-pages.ts     # ★ each route's sections and source files
│           │   └── generated-sources.ts   # GENERATED — do not edit
│           ├── components/          # harness chrome (nav, header, source, health)
│           ├── features/            # ★ the Angular doc code that actually runs
│           ├── doc-excerpts/        # Angular doc code that cannot compile (excluded)
│           └── pages/               # doc-page.ts, demos.ts, introduction, status, doc-sync
│
└── backend/                   # Claude Agent SDK TypeScript agent over AG-UI  → :8000
    ├── main.ts                # ★ ClaudeAgentAdapter, getWeather tool, Express SSE
    ├── claude-agent-sdk-adapter.ts     # quickstart excerpt, not imported
    └── src/agent/subagents-prompts.ts  # Sub-agents excerpt, not imported
```

The nav, every route header, the routes themselves, the demo links, the status table, and the doc-sync page list all derive from `frontend/src/app/lib/nav-config.ts`, so a route's status is stated once.

**Doc code vs everything else.** Files under `features/`, `doc-excerpts/`, `doc-code/`, `frontend/lib/` and the two backend excerpts are doc code, kept as published. Every deviation from a published snippet is called out in the file's header comment. Everything else is this harness's own code and follows `frontend/AGENTS.md`.

---

## References

**Getting Started** — [Angular + Claude Agent SDK TypeScript](https://docs.copilotkit.ai/angular/claude-sdk-typescript)

**Chat** — [Prebuilt Components](https://docs.copilotkit.ai/angular/claude-sdk-typescript/prebuilt-components) · [CSS Customization](https://docs.copilotkit.ai/angular/claude-sdk-typescript/custom-look-and-feel/css) · [Slots](https://docs.copilotkit.ai/angular/claude-sdk-typescript/custom-look-and-feel/slots) · [Headless UI](https://docs.copilotkit.ai/angular/claude-sdk-typescript/custom-look-and-feel/headless-ui) · [Threads Drawer](https://docs.copilotkit.ai/angular/claude-sdk-typescript/prebuilt-components/copilot-threads-drawer) · [Headless Threads](https://docs.copilotkit.ai/angular/claude-sdk-typescript/headless-threads) · [Frontend Tools](https://docs.copilotkit.ai/angular/claude-sdk-typescript/frontend-tools)

**Generative UI** — [Components as Tools](https://docs.copilotkit.ai/angular/claude-sdk-typescript/generative-ui/tool-based) · [Tool Call Rendering](https://docs.copilotkit.ai/angular/claude-sdk-typescript/generative-ui/tool-rendering)

**Interactivity** — [Shared State](https://docs.copilotkit.ai/angular/claude-sdk-typescript/shared-state) · [Render agent state in your app](https://docs.copilotkit.ai/claude-sdk-typescript/shared-state/rendering-in-app) · [Agent Read-Only Context](https://docs.copilotkit.ai/angular/claude-sdk-typescript/shared-state/agent-readonly) · [HITL Overview](https://docs.copilotkit.ai/angular/claude-sdk-typescript/human-in-the-loop) · [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/claude-sdk-typescript/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/angular/claude-sdk-typescript/human-in-the-loop/headless) · [Governed Action Approval UI](https://docs.copilotkit.ai/claude-sdk-typescript/human-in-the-loop/governed-actions)

**Agent capabilities** — [Sub-agents](https://docs.copilotkit.ai/angular/claude-sdk-typescript/multi-agent/subagents)

**Built-in Agent** — [Server Tools](https://docs.copilotkit.ai/angular/built-in-agent/server-tools) · [MCP Servers](https://docs.copilotkit.ai/angular/built-in-agent/mcp-servers) · [Model Selection](https://docs.copilotkit.ai/angular/built-in-agent/model-selection) · [Advanced Configuration](https://docs.copilotkit.ai/angular/built-in-agent/advanced-configuration)

**Backend** — [Copilot Runtime](https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/copilot-runtime) · [Runtime HTTP endpoints](https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/runtime-endpoints) · [Use any model router](https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/custom-agent) · [Write your own AG-UI agent](https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/custom-ag-ui-agent) · [AgentRunner and persistence](https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/agent-runner) · [Connect AG-UI agents](https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/ag-ui)

**External** — [Claude Agent SDK](https://docs.claude.com/en/api/agent-sdk/overview) · [AG-UI protocol](https://ag-ui.com) · [Angular API reference](https://docs.copilotkit.ai/reference/angular)
