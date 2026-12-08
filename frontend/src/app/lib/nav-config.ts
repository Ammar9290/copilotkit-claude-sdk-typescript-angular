/**
 * The nav, every route header, the demo links, the status table, and the set
 * of doc pages the drift check fetches all read from here, so a doc page and
 * its implementation status are described exactly once.
 *
 * Groups mirror the sidebar at https://docs.copilotkit.ai/angular/claude-sdk-typescript.
 * Route paths mirror the doc slugs, so `/frontend-tools` here tests
 * `/angular/claude-sdk-typescript/frontend-tools` there.
 */

/**
 * There is exactly one doc-sync date in this repo, and it is not here: it is
 * `syncedAt` in `doc-snapshot/manifest.json`, written every time the sync
 * button runs. A hand-maintained date alongside it only ever drifted out of
 * agreement with the machine one, so it was removed — `/doc-sync` is the
 * single place that answers "how current are these docs".
 */
export const DOCS_ROOT = 'https://docs.copilotkit.ai/angular/claude-sdk-typescript';

/**
 * working   — implemented and exercisable against the local stack.
 * partial   — implemented, but something outside this repo limits it
 *             (a premium license, an agent behavior this backend lacks).
 * reference — intentionally not a live feature; notes and source only.
 * broken    — the published code cannot run as written. Kept verbatim.
 */
export type RouteStatus = 'working' | 'partial' | 'reference' | 'broken' | 'not-started';

export interface RouteMeta {
  /** App route path. */
  path: string;
  /** Nav label. */
  title: string;
  /** Doc page this route tests, relative to docs.copilotkit.ai. */
  docPath: string;
  /** One-line description in our own words. */
  summary: string;
  status: RouteStatus;
  /** Shown in the route header when the status is not plain "working". */
  statusNote?: string;
  /** Feature requires CopilotKit Intelligence. */
  premium?: boolean;
  /**
   * This route owns a live interactive surface, which lives at `<path>/demo`
   * rather than on the page itself. The doc route keeps the explanation and the
   * source; the demo route is chrome-free so it can be screen-recorded alone.
   */
  hasDemo?: boolean;
}

/** Where a route's interactive demo lives, if it has one. */
export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === '/' ? '/demo' : `${route.path}/demo`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

/** Doc pages under the Angular + Claude Agent SDK TypeScript prefix. */
const DOC = '/angular/claude-sdk-typescript';

/**
 * "Render agent state in your app" and "Governed Action Approval UI" have no
 * page under `/angular/...` (both 404). The sidebar entries resolve to the
 * framework-only pages, which carry React code only.
 */
const REACT_ONLY_DOC = '/claude-sdk-typescript';
const REACT_ONLY_NOTE =
  'The docs serve this page with React code only (@copilotkit/react-core/v2 hooks); there is no Angular version. The code is stored verbatim and not mounted.';

/**
 * The Built-in Agent pages are served under `/angular/built-in-agent/...`;
 * the `/angular/claude-sdk-typescript/...` URLs 404.
 */
const BUILT_IN_DOC = '/angular/built-in-agent';
const BUILT_IN_NOTE =
  'BuiltInAgent is CopilotKit’s own runtime agent. This harness’s agent is the Claude Agent SDK TypeScript backend, so these snippets are stored verbatim and not registered.';

export const NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    routes: [
      {
        path: '/',
        title: 'Introduction',
        docPath: DOC,
        summary: 'What this harness covers and how the three processes fit together.',
        status: 'reference',
        statusNote: 'Landing page — orientation and a live connection check.',
      },
      {
        path: '/quickstart',
        hasDemo: true,
        title: 'Quickstart',
        docPath: DOC,
        summary:
          'provideCopilotKit pointed at the runtime, one copilot-chat, and the Claude Agent SDK adapter backend step.',
        status: 'partial',
        statusNote:
          'The Angular steps run. The backend step’s claude-agent-sdk-adapter.ts excerpt references buildBackendToolServer, normalizeClaudeAgentSdkModel, Emit and ExecuteTool, which the page never defines, so it is stored verbatim and the agent process is still backend/main.ts.',
      },
    ],
  },
  {
    title: 'Chat',
    routes: [
      {
        path: '/prebuilt-components',
        hasDemo: true,
        title: 'Prebuilt Components',
        docPath: `${DOC}/prebuilt-components`,
        summary: 'An inline copilot-chat on the support agent, plus a popup and a docked sidebar.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/css',
        hasDemo: true,
        title: 'Custom Look and Feel',
        docPath: `${DOC}/custom-look-and-feel/css`,
        summary: 'Scoped CSS on the chat’s stable copilotKit* classes.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/slots',
        hasDemo: true,
        title: 'Slots (Subcomponents)',
        docPath: `${DOC}/custom-look-and-feel/slots`,
        summary: 'A standalone component passed as assistantMessageComponent.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/headless-ui',
        hasDemo: true,
        title: 'Fully Headless UI',
        docPath: `${DOC}/custom-look-and-feel/headless-ui`,
        summary: 'A transcript and composer on injectAgentStore and CopilotKitCore.runAgent.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Threads',
    routes: [
      {
        path: '/prebuilt-components/copilot-threads-drawer',
        hasDemo: true,
        title: 'Threads Drawer',
        docPath: `${DOC}/prebuilt-components/copilot-threads-drawer`,
        summary:
          'CopilotThreadsDrawer and copilot-chat under one provideCopilotChatConfiguration.',
        status: 'partial',
        premium: true,
        statusNote:
          'Thread data comes from CopilotKit Intelligence. Without a valid CPK_INTELLIGENCE_API_KEY on the runtime, the drawer renders its locked state.',
      },
      {
        path: '/headless-threads',
        hasDemo: true,
        title: 'Headless Threads',
        docPath: `${DOC}/headless-threads`,
        summary: 'A hand-built thread list on injectThreads.',
        status: 'partial',
        premium: true,
        statusNote:
          'Thread data comes from CopilotKit Intelligence. The component’s select() only logs the id, as published, so picking a thread does not reopen it.',
      },
      {
        path: '/frontend-tools',
        hasDemo: true, // ADDED (harness): demo route for the QA recorder
        title: 'Frontend Tools',
        docPath: `${DOC}/frontend-tools`,
        summary: 'A typed FrontendToolConfig that sets a writable signal.',
        status: 'broken',
        statusNote:
          'The only snippet is a Showcase excerpt that references BackgroundToolArgs and resolveGradient, which the page never defines, and has no imports. Stored verbatim and excluded from the build.',
      },
    ],
  },
  {
    title: 'Generative UI · Controlled',
    routes: [
      {
        path: '/generative-ui/tool-based',
        hasDemo: true,
        title: 'Components as Tools',
        docPath: `${DOC}/generative-ui/tool-based`,
        summary: 'registerComponent: a standalone component the agent calls as a tool.',
        status: 'working',
      },
      {
        path: '/generative-ui/tool-rendering',
        hasDemo: true,
        title: 'Tool Call Rendering',
        docPath: `${DOC}/generative-ui/tool-rendering`,
        summary:
          'One WeatherCardComponent, registered as a frontend tool and as a render-only renderer.',
        status: 'partial',
        statusNote:
          'The frontend-tool handler fetches /api/weather, which the page never defines. The render-only path renders the backend’s getWeather call, whose argument is location, not city.',
      },
      {
        // ADDED (2026-12-08, owner's request): the React docs page carries an Angular tab; built from it
        // in its own app, frontend-genui/ (ng serve :4361, runtime :8542), since provideGenerativeUI must
        // sit in the ROOT providers and would otherwise change every other page.
        path: '/generative-ui/components',
        hasDemo: true,
        title: 'Components and surfaces',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components`,
        summary:
          'provideGenerativeUI({ ui: standardUI }) in the root providers, a copilot-chat, and the page’s own BuiltInAgent runtime (TanStack AI, gpt-6-luna).',
        status: 'broken',
        statusNote:
          'Runs in its own Angular app, frontend-genui/ (:4361); the demo route forwards there. The page’s server.ts (:8542) crashes on start in an Angular app (ESM-only @tanstack/ai), and run as ESM every run fails with "chat() needs a threadId" (FINDINGS.md #5).',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /surfaces) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/surfaces',
        hasDemo: true,
        title: 'Surfaces',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/surfaces`,
        summary:
          'A shop page with copilot-generative-ui-surface targets: featured (scoped to ProductGrid/ProductCard, fallback row), one recommendations-<id> per product, sidebar-notes with autoScroll off; the error-boundary config on provideGenerativeUI.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/surfaces); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /catalogs) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/catalogs',
        hasDemo: true,
        title: 'Catalogs',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/catalogs`,
        summary:
          'createGenerativeUI shopUI (ProductGrid with a GenerativeUIChildren slot, ProductCard) in the root providers; appUI extends [standardUI, cartUI] and its exportA2UICatalog JSON.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/catalogs); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /standard-catalog) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/standard-catalog',
        hasDemo: true,
        title: 'Standard catalog',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/standard-catalog`,
        summary:
          'provideGenerativeUI({ ui: standardUI }) with the chart/icons/map providers; /standard-catalog/custom runs appUI (extends + omit + Card override).',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/standard-catalog); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /state-and-actions) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/state-and-actions',
        hasDemo: true,
        title: 'State and actions',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/state-and-actions`,
        summary:
          'shopUI with state + bind (inCart), an addToCart function behind onAddToCart, a writable CheckoutForm; connectGenerativeUIState / registerGenerativeUIFunction on a CartStore.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/state-and-actions); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /theming) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/theming',
        hasDemo: true,
        title: 'Theming',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/theming`,
        summary:
          'provideGenerativeUI({ ui: standardUI, theme }) with the accent, font and radius variables; the dark-mode script in src/index.html.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/theming); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /transports) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/transports',
        hasDemo: true,
        title: 'Transports',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/transports`,
        summary:
          'Tool transport (default), markdown transport (/transports/markdown) and agentIds ["shop"] (/transports/agent-ids), one root config each.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/transports); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /markdown-mode) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/markdown-mode',
        hasDemo: true,
        title: 'Markdown mode',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/markdown-mode`,
        summary:
          'provideGenerativeUI({ ui: standardUI, transport: "markdown" }): the agent writes a2ui code blocks in its reply; /markdown-mode/own-prompt sets sendContext: false.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/markdown-mode); the demo route forwards there. Status: assignment.json.',
      },
      {
        // ADDED (2026-12-08, owner's request): Components and surfaces sub-page, React docs page with an Angular
        // tab; built in frontend-genui/ (:4361, path /from-a2ui) on the repo's own runtime (:8540, Claude `default`).
        path: '/generative-ui/components/from-a2ui',
        hasDemo: true,
        title: 'Adopt from A2UI',
        docPath: `${REACT_ONLY_DOC}/generative-ui/components/from-a2ui`,
        summary:
          'The "After" setup: provideGenerativeUI({ ui: appUI }), appUI extends standardUI with Airport and Arrow; the "Before" a2ui catalog is kept verbatim, not mounted.',
        status: 'partial',
        statusNote: 'Runs in frontend-genui/ (:4361/from-a2ui); the demo route forwards there. Status: assignment.json.',
      },
    ],
  },
  {
    title: 'Interactivity · Shared state',
    routes: [
      {
        path: '/shared-state',
        hasDemo: true,
        title: 'Shared State',
        docPath: `${DOC}/shared-state`,
        summary: 'Read state through injectAgentStore, write it with agent.setState.',
        status: 'working',
      },
      {
        path: '/shared-state/rendering-in-app',
        title: 'Render agent state in your app',
        docPath: `${REACT_ONLY_DOC}/shared-state/rendering-in-app`,
        summary: 'A canvas that renders agent.state outside the chat.',
        status: 'broken',
        statusNote: REACT_ONLY_NOTE,
      },
      {
        path: '/shared-state/agent-readonly',
        hasDemo: true,
        title: 'Agent Read-Only Context',
        docPath: `${DOC}/shared-state/agent-readonly`,
        summary: 'connectAgentContext and the CopilotKitAgentContext directive.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Interactivity · Human-in-the-loop',
    routes: [
      {
        path: '/human-in-the-loop',
        hasDemo: true,
        title: 'HITL Overview',
        docPath: `${DOC}/human-in-the-loop`,
        summary: 'registerHumanInTheLoop: an approval card that pauses the run until respond().',
        status: 'working',
      },
      {
        path: '/human-in-the-loop/useInterrupt',
        hasDemo: true,
        title: 'Pausing the Agent for Input',
        docPath: `${DOC}/human-in-the-loop/useInterrupt`,
        summary: 'A typed injectInterrupt controller with resolve and cancel.',
        status: 'partial',
        statusNote:
          'Mounted and listening. The Claude Agent SDK backend never emits an AG-UI interrupt, so the panel stays empty.',
      },
      {
        path: '/human-in-the-loop/headless',
        hasDemo: true,
        title: 'Headless Interrupts',
        docPath: `${DOC}/human-in-the-loop/headless`,
        summary: 'The interruptController on the agent store, for the ticketing agent.',
        status: 'partial',
        statusNote:
          'Mounted and listening on the ticketing agent. The backend never emits an AG-UI interrupt, so nothing renders.',
      },
      {
        path: '/human-in-the-loop/governed-actions',
        title: 'Governed Action Approval UI',
        docPath: `${REACT_ONLY_DOC}/human-in-the-loop/governed-actions`,
        summary: 'An action envelope with allow, deny and require_approval verdicts.',
        status: 'broken',
        statusNote: `${REACT_ONLY_NOTE} Its agent sample is LangGraph Python.`,
      },
    ],
  },
  {
    title: 'Agent capabilities',
    routes: [
      {
        path: '/multi-agent/subagents',
        hasDemo: true,
        title: 'Sub-agents',
        docPath: `${DOC}/multi-agent/subagents`,
        summary: 'A supervisor that delegates to research, writing and critique sub-agents.',
        status: 'partial',
        statusNote:
          'The page gives the prompts and tool schemas but not the run loop (agent_server.ts) or the Angular helpers (readDelegations, subAgentRendererConfig, SubAgentName). The demo runs on harness-authored versions of those — backend/src/agent/subagents-server.ts and features/subagents/delegation-log.component.ts. Needs ANTHROPIC_API_KEY in backend/.env.',
      },
    ],
  },
  {
    title: 'Built-in Agent',
    routes: [
      {
        path: '/built-in-agent/server-tools',
        title: 'Server Tools',
        docPath: `${BUILT_IN_DOC}/server-tools`,
        summary: 'defineTool with Zod parameters, passed to BuiltInAgent.',
        status: 'reference',
        statusNote: BUILT_IN_NOTE,
      },
      {
        path: '/built-in-agent/mcp-servers',
        title: 'MCP Servers',
        docPath: `${BUILT_IN_DOC}/mcp-servers`,
        summary: 'mcpServers over SSE and HTTP, and user-managed mcpClients.',
        status: 'reference',
        statusNote: BUILT_IN_NOTE,
      },
      {
        path: '/built-in-agent/model-selection',
        hasDemo: true, // ADDED (harness): demo route for the QA recorder
        title: 'Model Selection',
        docPath: `${BUILT_IN_DOC}/model-selection`,
        summary: 'provider:model strings, AI SDK model instances, and OpenAI-compatible routers.',
        status: 'reference',
        statusNote: BUILT_IN_NOTE,
      },
      {
        path: '/built-in-agent/advanced-configuration',
        hasDemo: true, // ADDED (harness): demo route for the QA recorder
        title: 'Advanced Configuration',
        docPath: `${BUILT_IN_DOC}/advanced-configuration`,
        summary: 'maxSteps, toolChoice, generation parameters, overridable properties.',
        status: 'reference',
        statusNote: BUILT_IN_NOTE,
      },
    ],
  },
  {
    title: 'Backend · Runtime',
    routes: [
      {
        path: '/backend/copilot-runtime',
        title: 'Copilot Runtime',
        docPath: `${DOC}/backend/copilot-runtime`,
        summary: 'The server between the browser and the agents, and how agents are named.',
        status: 'reference',
        statusNote:
          'The page’s runtime snippets are Next.js route files. This harness’s runtime is the Node listener in server.ts, shown alongside them.',
      },
      {
        path: '/backend/runtime-endpoints',
        title: 'Runtime HTTP endpoints',
        docPath: `${DOC}/backend/runtime-endpoints`,
        summary: 'The multi-route and single-route HTTP surface, and how to probe it with curl.',
        status: 'reference',
        statusNote:
          'The curl probes use port 4000; this harness’s runtime listens on 8200.',
      },
      {
        path: '/backend/custom-agent',
        title: 'Use any model router',
        docPath: `${DOC}/backend/custom-agent`,
        summary: 'BuiltInAgent factory mode with AI SDK, TanStack AI, or a custom stream.',
        status: 'reference',
        statusNote: BUILT_IN_NOTE,
      },
      {
        path: '/backend/custom-ag-ui-agent',
        hasDemo: true,
        title: 'Write your own AG-UI agent',
        docPath: `${DOC}/backend/custom-ag-ui-agent`,
        summary: 'An AbstractAgent subclass registered in the runtime’s agents map.',
        status: 'working',
        statusNote:
          'EchoAgent runs in the runtime under the key echo, not default: default is the Claude agent, and an Intelligence runtime takes no runner.',
      },
      {
        path: '/backend/agent-runner',
        title: 'AgentRunner and persistence',
        docPath: `${DOC}/backend/agent-runner`,
        summary: 'InMemoryAgentRunner, SqliteAgentRunner, and extending a runner.',
        status: 'reference',
        statusNote:
          'This runtime uses Intelligence, which wires its own IntelligenceAgentRunner and rejects a runner option, so none of these runners can be passed.',
      },
      {
        path: '/backend/ag-ui',
        hasDemo: true,
        title: 'Connect AG-UI agents',
        docPath: `${DOC}/backend/ag-ui`,
        summary: 'An agent-status component on injectAgentStore, and the proxy pattern.',
        status: 'working',
        statusNote:
          'The event-subscription snippet is a class-body fragment, so it is stored verbatim and not mounted.',
      },
    ],
  },
  {
    title: 'Doc Sync',
    routes: [
      {
        path: '/doc-sync',
        title: 'Doc drift',
        docPath: DOC,
        summary:
          'Re-fetches the markdown behind every tracked doc page and diffs it against the stored snapshot, flagging changes inside code blocks.',
        status: 'reference',
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: 'Working',
  partial: 'Partial',
  reference: 'Reference',
  broken: 'Broken',
  'not-started': 'Not started',
};
