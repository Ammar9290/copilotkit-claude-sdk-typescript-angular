/**
 * What each doc route shows: pass/fail instructions, then the doc page's
 * sections in order, each with the files that implement it.
 *
 * Source paths are keys of the generated source map (repo-relative to
 * `frontend/`), so every panel renders the exact bytes on disk:
 *
 * - `src/app/features/**` — Angular doc code that is mounted and runs.
 * - `src/app/doc-excerpts/**` — Angular doc code that cannot compile as
 *   published. Excluded from the app build; `npm run check:doc-excerpts`
 *   type-checks it on its own.
 * - `doc-code/**` — every other snippet, verbatim and not mounted: runtime
 *   files written for Next.js, BuiltInAgent config, React-only pages, shell.
 * - `lib/**`, `server.ts`, `../backend/**` — runtime and agent code.
 *
 * Bodies are trusted static HTML written for this harness.
 */

export interface DocSource {
  path: string;
  note?: string;
}

export interface DocSection {
  heading: string;
  body?: string;
  sources?: DocSource[];
}

export interface DocPageContent {
  tryIt?: string;
  sections: DocSection[];
}

const NOT_MOUNTED = 'verbatim · not mounted';
const EXCLUDED = 'verbatim · excluded from the build';

function code(dir: string, ...files: string[]): DocSource[] {
  return files.map((file) => ({ path: `doc-code/${dir}/${file}`, note: NOT_MOUNTED }));
}

export const DOC_PAGES: Record<string, DocPageContent> = {
  '/quickstart': {
    tryIt: `Open the demo and send a message. <strong>Pass:</strong> the reply streams in.
      <strong>Fail:</strong> nothing streams — check the connection panel on the Introduction route.`,
    sections: [
      {
        heading: 'Create your Angular app',
        sources: code('quickstart', '01.sh'),
      },
      {
        heading: 'Install CopilotKit',
        body: `Three tabs: npm, pnpm, yarn.`,
        sources: code('quickstart', '02.sh', '03.sh', '04.sh'),
      },
      {
        heading: 'Connect the selected agent backend',
        body: `The page installs the Claude Agent SDK packages and bridges the SDK to AG-UI with
          <code>ClaudeAgentAdapter</code>. Both blocks are titled <code>claude-agent-sdk-adapter.ts</code>,
          so they are stored together in one file. The file is not imported anywhere: it calls
          <code>buildBackendToolServer</code> and <code>normalizeClaudeAgentSdkModel</code> and uses the
          <code>Emit</code> and <code>ExecuteTool</code> types, none of which the page defines. The agent
          process stays <code>backend/main.ts</code>.`,
        sources: [
          ...code('quickstart', '05.sh'),
          { path: '../backend/claude-agent-sdk-adapter.ts', note: NOT_MOUNTED },
          { path: '../backend/main.ts', note: 'the agent process that runs' },
        ],
      },
      {
        heading: 'Expose the selected backend through Copilot Runtime',
        body: `The callout defers the runtime to the Copilot Runtime guide: register the backend as
          the <code>default</code> agent at <code>/api/copilotkit</code>.`,
        sources: [{ path: 'server.ts' }],
      },
      {
        heading: 'Import the styles',
        sources: [{ path: 'src/styles.css', note: 'the first import after Tailwind is the doc step' }],
      },
      {
        heading: 'Connect to Copilot Runtime',
        body: `The provider call is verbatim. The router, hydration and error-listener providers
          around it belong to this harness.`,
        sources: [{ path: 'src/app/app.config.ts' }, ...code('quickstart', '09.ts')],
      },
      {
        heading: 'Add the chat UI',
        body: `The page's root component, verbatim. The demo mounts it inside the harness's own root.`,
        sources: [{ path: 'src/app/features/quickstart/app.ts' }],
      },
      {
        heading: 'Run the backend, runtime, and Angular app',
        sources: code('quickstart', '11.sh'),
      },
    ],
  },

  '/prebuilt-components': {
    tryIt: `Open the demo. <strong>Pass:</strong> the inline chat answers; clicking the popup launcher
      opens the popup, and a message sent there gets its reply in the popup.`,
    sections: [
      {
        heading: 'Add an inline chat',
        sources: [{ path: 'src/app/features/prebuilt-components/support-chat.component.ts' }],
      },
      {
        heading: 'Use a popup or sidebar',
        body: `Both models start closed (<code>signal(false)</code>), so the sidebar has no launcher of
          its own on screen until it is opened — kept as published.`,
        sources: [{ path: 'src/app/features/prebuilt-components/app.component.ts' }],
      },
    ],
  },

  '/custom-look-and-feel/css': {
    tryIt: `Open the demo and send a message. <strong>Pass:</strong> your message is white on blue,
      the reply is dark blue on pale blue.`,
    sections: [
      {
        heading: 'Scope CSS changes',
        body: `The rules sit at the end of the global stylesheet. The demo puts the
          <code>support-chat</code> scope class on a wrapper around the Prebuilt Components inline chat.`,
        sources: [{ path: 'src/styles.css', note: 'last block is the doc step' }],
      },
    ],
  },

  '/custom-look-and-feel/slots': {
    tryIt: `Open the demo and send a message. <strong>Pass:</strong> every reply renders inside an
      "Assistant" labelled article — the custom component — instead of the default bubble.`,
    sections: [
      {
        heading: 'Replace an assistant message',
        body: `The chat component gives its host no height, as published; the demo frame provides one.`,
        sources: [
          { path: 'src/app/features/slots/custom-assistant-message.component.ts' },
          { path: 'src/app/features/slots/support-chat.component.ts' },
        ],
      },
    ],
  },

  '/custom-look-and-feel/headless-ui': {
    tryIt: `Type a message and click <strong>Send</strong>. <strong>Pass:</strong> your message
      appears, then "Agent is working…", then the reply.`,
    sections: [
      {
        heading: 'Build a headless chat',
        sources: [{ path: 'src/app/features/headless-ui/headless-chat.component.ts' }],
      },
    ],
  },

  '/prebuilt-components/copilot-threads-drawer': {
    tryIt: `Open the demo. <strong>Pass with Intelligence:</strong> the drawer lists saved
      conversations and selecting one loads it into the chat. <strong>Pass without:</strong> the
      drawer shows its locked state.`,
    sections: [
      {
        heading: 'Threads Drawer',
        sources: [{ path: 'src/app/features/threads-drawer/conversations.component.ts' }],
      },
    ],
  },

  '/headless-threads': {
    tryIt: `Open the demo. <strong>Pass:</strong> "Loading conversations…", then one button per
      saved thread. Clicking one logs its id to the console — that is all the published
      <code>select()</code> does.`,
    sections: [
      {
        heading: 'Resume a specific thread',
        body: `The template fragment binds a <code>selectedThreadId</code> signal the page never
          declares, so it is not mounted.`,
        sources: [
          ...code('headless-threads', '01.html'),
          { path: 'src/app/features/headless-threads/thread-list.component.ts' },
        ],
      },
    ],
  },

  '/frontend-tools': {
    sections: [
      {
        heading: 'Register a browser tool',
        body: `The page quotes this from the Showcase. As published it has no imports, and
          <code>BackgroundToolArgs</code> and <code>resolveGradient</code> are never defined, so it
          cannot compile. It is kept verbatim outside the app build; run
          <code>npm run check:doc-excerpts</code> from <code>frontend/</code> to see the errors.`,
        sources: [{ path: 'src/app/doc-excerpts/frontend-tools/tool-feature-model.ts', note: EXCLUDED }],
      },
    ],
  },

  '/generative-ui/tool-based': {
    tryIt: `Ask <em>Show me incident INC-4711, it is a sev1.</em> <strong>Pass:</strong> "Loading
      incident…", then a card with the id and severity.`,
    sections: [
      {
        heading: 'Let the agent display one of your components',
        sources: [
          { path: 'src/app/features/components-as-tools/incident-card.component.ts' },
          { path: 'src/app/features/components-as-tools/show-incident.tool.ts' },
        ],
      },
    ],
  },

  '/generative-ui/tool-rendering': {
    tryIt: `Ask for the weather in Paris, once in each mode. <strong>Frontend tool:</strong> the card
      shows "Loading weather for Paris", then the handler's <code>/api/weather</code> response.
      <strong>Render only:</strong> the card renders the backend's <code>getWeather</code> call,
      whose argument is <code>location</code>, so <code>call.args.city</code> is empty.`,
    sections: [
      {
        heading: 'Render a tool result',
        body: `The demo mounts one registration at a time: both use the name <code>getWeather</code>.`,
        sources: [
          { path: 'src/app/features/tool-rendering/weather-card.component.ts' },
          { path: 'src/app/features/tool-rendering/weather-frontend-tool.ts' },
          { path: 'src/app/features/tool-rendering/weather-render-tool.ts' },
          { path: '../backend/main.ts', note: 'the server-side getWeather' },
        ],
      },
    ],
  },

  // ADDED (2026-12-08): the React docs page's Angular tab, built in frontend-genui/.
  '/generative-ui/components': {
    tryIt: `Send "Compare the Starter, Team, and Enterprise plans in a table".
      <strong>Pass:</strong> a table component (not markdown) renders in the chat.`,
    sections: [
      {
        heading: 'Add the runtime and an agent',
        body: `The page's <code>server.ts</code>: a BuiltInAgent in factory mode on TanStack AI (<code>gpt-6-luna</code>), on :8542.`,
        sources: [{ path: '../frontend-genui/server.ts' }],
      },
      {
        heading: 'Turn on generative UI',
        body: `Runs as its own Angular app (<code>frontend-genui/</code>, :4361): <code>provideGenerativeUI</code> must be in the root providers.`,
        sources: [
          { path: '../frontend-genui/src/app/app.config.ts' },
          { path: '../frontend-genui/src/styles.css' },
          { path: '../frontend-genui/src/app/app.ts' },
        ],
      },
    ],
  },

  // ADDED (2026-12-08): the Components and surfaces sub-pages (React docs pages, Angular tab), built in
  // frontend-genui/src/pages/<sub>/ on the repo's own runtime (:8540, Claude `default` agent).
  '/generative-ui/components/surfaces': {
    tryIt: `Send "Show me cheap running shoes". <strong>Pass:</strong> the dashed fallback row under Featured is
      replaced by a ProductGrid of ProductCards in the <code>featured</code> target.`,
    sections: [
      {
        heading: 'Add a page target',
        body: `<code>ProductRow</code>, <code>Product</code> and the shop data are never shown on the page (ADDED).`,
        sources: [
          { path: '../frontend-genui/src/pages/surfaces/featured-products.component.ts' },
          { path: '../frontend-genui/src/pages/surfaces/product-row.component.ts' },
        ],
      },
      {
        heading: 'Limit the components · Scroll to the surface',
        body: `The limit is on the <code>featured</code> target above (the one-line variant has the same id, so it is not mounted twice). <code>sidebar-notes</code> and the scroll-margin CSS are in the root component.`,
        sources: [{ path: '../frontend-genui/src/pages/surfaces/main.ts' }],
      },
      { heading: 'One target for each item', sources: [{ path: '../frontend-genui/src/pages/surfaces/product-page.component.ts' }] },
      {
        heading: 'When a component fails',
        body: `<code>MyFallback</code> is described, never shown (ADDED).`,
        sources: [
          { path: '../frontend-genui/src/pages/surfaces/app.config.ts' },
          { path: '../frontend-genui/src/pages/surfaces/my-fallback.component.ts' },
        ],
      },
    ],
  },
  '/generative-ui/components/catalogs': {
    tryIt: `Send "Show me the three cheapest running shoes as product cards in a grid." <strong>Pass:</strong> a ProductGrid of ProductCards renders in the chat.`,
    sections: [
      {
        heading: 'Create a catalog',
        sources: [
          { path: '../frontend-genui/src/pages/catalogs/shop-ui.ts' },
          { path: '../frontend-genui/src/pages/catalogs/app.config.ts' },
        ],
      },
      { heading: 'Type your components', body: 'Shows a type error on purpose, so it is kept out of the build.', sources: [{ path: '../frontend-genui/doc-excerpts/catalogs-typed-inputs.ts', note: 'verbatim · not mounted' }] },
      {
        heading: 'Combine catalogs · Export the catalog',
        body: `<code>cartUI</code> and <code>Hero</code> are never defined (ADDED); the export is shown on the demo page (no <code>fs</code> in the browser).`,
        sources: [{ path: '../frontend-genui/src/pages/catalogs/app-ui.ts' }],
      },
    ],
  },
  '/generative-ui/components/standard-catalog': {
    tryIt: `Send "Compare the Starter, Team, and Enterprise plans in a table". <strong>Pass:</strong> a standard Table renders in the chat. <code>:4361/standard-catalog/custom</code> runs appUI (extend, omit, Card override).`,
    sections: [
      { heading: 'Use it as it is', sources: [{ path: '../frontend-genui/src/pages/standard-catalog/app.config.ts' }] },
      { heading: 'Add your own components · Drop components · Replace a component', sources: [{ path: '../frontend-genui/src/pages/standard-catalog/app-ui.ts' }] },
    ],
  },
  '/generative-ui/components/state-and-actions': {
    tryIt: `Send "Show a ProductCard for the Trail Runner (productId p-trail) so I can add it to my cart." <strong>Pass:</strong> the card shows "In cart: 0" and an Add to cart button; clicking it adds the shoe to the cart panel and the card's count goes up.`,
    sections: [
      {
        heading: 'Show live app state · Run your code on a click · Keep what the user types',
        body: `The page's two <code>shopUI</code> versions and the <code>CheckoutForm</code> entry are merged into one catalog; <code>CartStore</code> is never shown (ADDED).`,
        sources: [
          { path: '../frontend-genui/src/pages/state-and-actions/shop-ui.ts' },
          { path: '../frontend-genui/src/pages/state-and-actions/product-card.component.ts' },
          { path: '../frontend-genui/src/pages/state-and-actions/cart-state.component.ts' },
          { path: '../frontend-genui/src/pages/state-and-actions/cart-actions.component.ts' },
          { path: '../frontend-genui/src/pages/state-and-actions/checkout-form.component.ts' },
          { path: '../frontend-genui/src/pages/state-and-actions/cart.store.ts' },
        ],
      },
    ],
  },
  '/generative-ui/components/theming': {
    tryIt: `Send "Show a card with a title, a short description and a primary button labelled Upgrade." <strong>Pass:</strong> the button uses the amber accent (#d97706) and the 10px radius.`,
    sections: [
      { heading: 'Theme', sources: [{ path: '../frontend-genui/src/pages/theming/app.config.ts' }, { path: '../frontend-genui/src/pages/theming/theme.ts' }] },
      { heading: 'Dark mode', sources: [{ path: '../frontend-genui/src/index.html' }] },
    ],
  },
  '/generative-ui/components/transports': {
    tryIt: `Send "Compare the Starter, Team, and Enterprise plans in a table". <strong>Pass:</strong> a Table renders (tool transport). <code>:4361/transports/markdown</code> and <code>/transports/agent-ids</code> run the other two snippets.`,
    sections: [
      {
        heading: 'Tool transport · Markdown transport · Only some agents',
        body: `The runtime snippet (<code>generativeUI: true</code>) is not set on the repo's runtime: left out is the documented default.`,
        sources: [
          { path: '../frontend-genui/src/pages/transports/app.config.ts' },
          { path: '../frontend-genui/src/pages/transports/app.config.markdown.ts' },
          { path: '../frontend-genui/src/pages/transports/app.config.agent-ids.ts' },
        ],
      },
    ],
  },
  '/generative-ui/components/markdown-mode': {
    tryIt: `Send "Give me an estimate I can play with: a slider for seats (1 to 50) and the monthly price at $29 per seat." <strong>Pass:</strong> the reply's a2ui block renders as a live surface with a slider.`,
    sections: [
      { heading: 'Turn it on', sources: [{ path: '../frontend-genui/src/pages/markdown-mode/app.config.ts' }] },
      { heading: 'Build your own prompt', sources: [{ path: '../frontend-genui/src/pages/markdown-mode/app.config.own-prompt.ts' }] },
    ],
  },
  '/generative-ui/components/from-a2ui': {
    tryIt: `Send "Show my flight from SFO (San Francisco) to JFK (New York): an Airport, an Arrow and another Airport in a Row." <strong>Pass:</strong> two Airport components with an Arrow render.`,
    sections: [
      { heading: 'Before', sources: [{ path: '../frontend-genui/doc-excerpts/from-a2ui-before.ts', note: 'verbatim · not mounted' }] },
      {
        heading: 'After',
        body: `The renderers <code>Airport</code> and <code>Arrow</code> are never shown (ADDED).`,
        sources: [
          { path: '../frontend-genui/src/pages/from-a2ui/app-ui.ts' },
          { path: '../frontend-genui/src/pages/from-a2ui/app.config.ts' },
        ],
      },
    ],
  },

  '/shared-state': {
    tryIt: `Click <strong>Mark high priority</strong>, then ask the agent for the current priority.
      <strong>Pass:</strong> it answers "high".`,
    sections: [
      {
        heading: 'Read agent state',
        sources: [{ path: 'src/app/features/shared-state/workspace.component.ts' }],
      },
    ],
  },

  '/shared-state/rendering-in-app': {
    sections: [
      {
        heading: 'The pattern',
        sources: code('shared-state-rendering-in-app', '01.tsx'),
      },
      {
        heading: 'Put it anywhere in your layout',
        sources: code('shared-state-rendering-in-app', '02.tsx'),
      },
      {
        heading: 'Writing back from the main view',
        sources: code('shared-state-rendering-in-app', '03.tsx'),
      },
    ],
  },

  '/shared-state/agent-readonly': {
    tryIt: `Ask the agent for your name and timezone. <strong>Pass:</strong> "Ada" and
      America/Los_Angeles. Click <strong>Use London time</strong> and ask again: Europe/London.`,
    sections: [
      {
        heading: 'Send read-only application context',
        sources: [{ path: 'src/app/features/agent-readonly/account-context.component.ts' }],
      },
      {
        heading: 'Bind context in a template',
        sources: [{ path: 'src/app/features/agent-readonly/selection-context.component.ts' }],
      },
    ],
  },

  '/human-in-the-loop': {
    tryIt: `Ask <em>Delete my account — request my approval first.</em> <strong>Pass:</strong> the
      approval card appears and nothing continues until you click; Approve continues with
      <code>{ approved: true }</code>.`,
    sections: [
      {
        heading: 'Register a decision tool',
        body: `<code>ApprovalToolsService</code> is <code>@Injectable()</code> with no
          <code>providedIn</code>, so the demo provides and injects it in the component that hosts the chat.`,
        sources: [
          { path: 'src/app/features/hitl/approval-card.component.ts' },
          { path: 'src/app/features/hitl/approval-tools.service.ts' },
        ],
      },
    ],
  },

  '/human-in-the-loop/useInterrupt': {
    tryIt: `Open the demo. <strong>Expected here:</strong> the panel stays empty — the backend never
      emits an interrupt for it to show.`,
    sections: [
      {
        heading: 'Handle an interrupt with a typed controller',
        sources: [{ path: 'src/app/features/use-interrupt/interrupt-panel.component.ts' }],
      },
    ],
  },

  '/human-in-the-loop/headless': {
    tryIt: `Open the demo. <strong>Expected here:</strong> nothing renders —
      <code>hasInterrupt()</code> stays false because the backend never emits an interrupt.`,
    sections: [
      {
        heading: 'Handle an interrupt from the store',
        sources: [{ path: 'src/app/features/headless-interrupts/ticket-approval.component.ts' }],
      },
    ],
  },

  '/human-in-the-loop/governed-actions': {
    sections: [
      { heading: 'Action envelope', sources: code('human-in-the-loop-governed-actions', '01.ts') },
      {
        heading: 'Inline approval with useInterrupt',
        sources: code('human-in-the-loop-governed-actions', '02.tsx', '03.py'),
      },
      {
        heading: 'Tool-call approval with useHumanInTheLoop',
        sources: code('human-in-the-loop-governed-actions', '04.tsx'),
      },
    ],
  },

  '/multi-agent/subagents': {
    sections: [
      {
        heading: 'Setting up sub-agents',
        body: `The page shows the tool schemas twice and the prompts once, all titled
          <code>subagents-prompts.ts</code>; they are stored as one backend file. Nothing imports it —
          the run loop in <code>agent_server.ts</code> that executes the delegations is not on the page.`,
        sources: [{ path: '../backend/src/agent/subagents-prompts.ts', note: NOT_MOUNTED }],
      },
      {
        heading: 'Rendering a live delegation log',
        body: `A class-body excerpt from the Showcase. It references <code>readDelegations</code>,
          <code>subAgentRendererConfig</code> and <code>SubAgentName</code>, which the page never
          defines, so it is kept outside the app build.`,
        sources: [
          { path: 'src/app/doc-excerpts/subagents/agent-state-feature.component.ts', note: EXCLUDED },
        ],
      },
      {
        heading: 'What the demo runs (not from the docs)',
        body: `The missing pieces, written by this harness to the behaviour the page describes. The
          backend loop runs the supervisor on the Messages API with the page's tool schemas, runs each
          delegation as an isolated sub-agent call, and records it in <code>delegations</code> state
          (stable <code>id</code>, merged by id) with a <code>STATE_DELTA</code>. The Angular component
          keeps the excerpt's shape and defines the helpers it leaves out.`,
        sources: [
          { path: '../backend/src/agent/subagents-server.ts', note: 'harness-authored · mounted on POST /subagents' },
          { path: 'src/app/features/subagents/delegation-log.component.ts', note: 'harness-authored · mounted' },
          { path: 'server.ts', note: 'the `subagents` agent key' },
        ],
      },
    ],
  },

  '/built-in-agent/server-tools': {
    sections: [
      { heading: 'Defining a tool', sources: code('built-in-agent-server-tools', '01.ts') },
      { heading: 'Multiple tools', sources: code('built-in-agent-server-tools', '02.ts') },
      { heading: 'Complex Zod schemas', sources: code('built-in-agent-server-tools', '03.ts') },
      { heading: 'Error handling', sources: code('built-in-agent-server-tools', '04.ts') },
      { heading: 'Multi-step tool calling', sources: code('built-in-agent-server-tools', '05.ts') },
    ],
  },

  '/built-in-agent/mcp-servers': {
    sections: [
      { heading: 'SSE transport', sources: code('built-in-agent-mcp-servers', '01.ts', '02.ts') },
      { heading: 'HTTP transport', sources: code('built-in-agent-mcp-servers', '03.ts') },
      { heading: 'Multiple servers', sources: code('built-in-agent-mcp-servers', '04.ts', '05.ts') },
      { heading: 'Combining with server tools', sources: code('built-in-agent-mcp-servers', '06.ts') },
      {
        heading: 'User-managed MCP clients',
        sources: code('built-in-agent-mcp-servers', '07.ts', '08.ts', '09.ts', '10.ts'),
      },
    ],
  },

  '/built-in-agent/model-selection': {
    sections: [
      {
        heading: 'Supported Models',
        sources: code('built-in-agent-model-selection', '01.ts', '02.ts', '03.ts', '04.ts'),
      },
      {
        heading: 'Environment Variables',
        sources: code('built-in-agent-model-selection', '05.sh', '06.sh', '07.sh', '08.ts'),
      },
      {
        heading: 'Custom Models (AI SDK)',
        sources: code('built-in-agent-model-selection', '09.sh', '10.ts', '11.ts', '12.ts'),
      },
      {
        heading: 'OpenRouter, proxies, and bring-your-own LLM',
        sources: code('built-in-agent-model-selection', '13.ts', '14.ts'),
      },
    ],
  },

  '/built-in-agent/advanced-configuration': {
    sections: [
      { heading: 'Multi-step tool calling', sources: code('built-in-agent-advanced-configuration', '01.ts') },
      { heading: 'Tool choice', sources: code('built-in-agent-advanced-configuration', '02.ts') },
      { heading: 'System prompt', sources: code('built-in-agent-advanced-configuration', '03.ts') },
      { heading: 'Generation parameters', sources: code('built-in-agent-advanced-configuration', '04.ts') },
      {
        heading: 'Provider-specific options',
        sources: code('built-in-agent-advanced-configuration', '05.ts', '06.ts'),
      },
      {
        heading: 'Overridable properties',
        body: `The frontend half of this section is a React <code>CopilotKitProvider</code> snippet.`,
        sources: code('built-in-agent-advanced-configuration', '07.ts', '08.tsx'),
      },
      { heading: 'Message forwarding', sources: code('built-in-agent-advanced-configuration', '09.ts') },
      {
        heading: 'URL attachments',
        sources: code('built-in-agent-advanced-configuration', '10.ts', '11.ts'),
      },
    ],
  },

  '/backend/copilot-runtime': {
    sections: [
      {
        heading: 'Setting up the runtime',
        body: `The page's route file is for Next.js and its frontend step points at a relative
          <code>/api/copilotkit</code>. This harness runs the runtime as its own Node listener on port
          8200, as the Angular quickstart does.`,
        sources: [...code('backend-copilot-runtime', '01.ts', '02.ts'), { path: 'server.ts' }],
      },
      {
        heading: 'Which name identifies an agent',
        sources: code('backend-copilot-runtime', '03.ts', '04.html'),
      },
      { heading: 'The default agent', sources: code('backend-copilot-runtime', '05.ts') },
      {
        heading: 'Built-in middleware',
        sources: code('backend-copilot-runtime', '06.ts', '07.ts', '08.ts', '09.ts'),
      },
      {
        heading: 'Forwarding request headers to your agent',
        sources: code('backend-copilot-runtime', '10.ts', '11.ts'),
      },
      {
        heading: 'Connecting to an AG-UI agent directly',
        sources: code('backend-copilot-runtime', '12.ts'),
      },
    ],
  },

  '/backend/runtime-endpoints': {
    tryIt: `Probe the harness runtime: <code>curl -s http://localhost:8200/api/copilotkit/info</code>.
      <strong>Pass:</strong> the body lists <code>default</code>, <code>support</code>,
      <code>ticketing</code>, <code>research-agent</code> and <code>echo</code>.`,
    sections: [
      {
        heading: 'Multi-route mode (default)',
        sources: code('backend-runtime-endpoints', '01.json', '02.json', '03.sh'),
      },
      { heading: 'Thread routes', sources: code('backend-runtime-endpoints', '04.sh') },
      { heading: 'Probing the runtime with curl', sources: code('backend-runtime-endpoints', '05.sh') },
      {
        heading: 'Enable AG-UI Streams routes',
        sources: code(
          'backend-runtime-endpoints',
          '06.ts',
          '07.ts',
          '08.ts',
          '09.ts',
          '10.ts',
          '11.ts',
          '12.sh',
          '13.json',
          '14.sh',
          '15.json',
        ),
      },
      {
        heading: 'Single-route mode',
        sources: code('backend-runtime-endpoints', '16.ts', '17.json', '18.ts'),
      },
      { heading: 'CORS', sources: code('backend-runtime-endpoints', '19.ts') },
      { heading: 'Authenticating requests', sources: code('backend-runtime-endpoints', '20.ts', '21.ts') },
    ],
  },

  '/backend/custom-agent': {
    sections: [
      {
        heading: 'Quick Start',
        body: `Three tabs: AI SDK, TanStack AI, Custom.`,
        sources: code('backend-custom-agent', '01.ts', '02.ts', '03.ts'),
      },
      { heading: 'How It Works', sources: code('backend-custom-agent', '04.ts', '05.ts') },
      { heading: 'With Tools', sources: code('backend-custom-agent', '06.ts', '07.ts', '08.ts') },
      { heading: 'With Reasoning (Thinking Models)', sources: code('backend-custom-agent', '09.ts', '10.ts') },
      {
        heading: 'With System Prompt, Context, and State',
        sources: code('backend-custom-agent', '11.ts', '12.ts'),
      },
      { heading: 'With forwardedProps', sources: code('backend-custom-agent', '13.ts', '14.ts', '15.ts') },
    ],
  },

  '/backend/custom-ag-ui-agent': {
    tryIt: `Open the demo and send <em>hello</em>. <strong>Pass:</strong> the agent replies
      <em>You said: hello</em>.`,
    sections: [
      { heading: 'Install', sources: code('backend-custom-ag-ui-agent', '01.sh') },
      { heading: 'A minimal agent', sources: [{ path: 'lib/echo-agent.ts' }] },
      {
        heading: 'Register it in the runtime',
        body: `The page registers <code>EchoAgent</code> as <code>default</code> with an
          <code>InMemoryAgentRunner</code>. This runtime has Intelligence, which rejects a
          <code>runner</code>, and <code>default</code> is the Claude agent, so it is registered as
          <code>echo</code> in <code>server.ts</code>.`,
        sources: [...code('backend-custom-ag-ui-agent', '03.ts'), { path: 'server.ts' }],
      },
      {
        heading: 'Override clone when the agent has its own fields',
        body: `<code>SupportAgent</code> needs a <code>SupportClient</code>, which the page leaves to you,
          so it is stored but not registered.`,
        sources: [
          { path: 'lib/support-agent.ts', note: NOT_MOUNTED },
          ...code('backend-custom-ag-ui-agent', '05.txt'),
        ],
      },
      { heading: 'Remote agents: use HttpAgent', sources: code('backend-custom-ag-ui-agent', '06.ts') },
    ],
  },

  '/backend/agent-runner': {
    sections: [
      { heading: 'The abstraction', sources: code('backend-agent-runner', '01.ts') },
      { heading: 'Choosing a runner', sources: code('backend-agent-runner', '02.ts', '03.txt') },
      {
        heading: 'Bounding in-memory history',
        sources: code('backend-agent-runner', '04.ts', '05.sh', '06.ts'),
      },
      { heading: 'Handling a second run on a busy thread', sources: code('backend-agent-runner', '07.ts') },
      { heading: 'Extending a runner for a custom backend', sources: code('backend-agent-runner', '08.ts') },
    ],
  },

  '/backend/ag-ui': {
    tryIt: `Open the demo and send a message. <strong>Pass:</strong> the message count rises and
      "Agent is running…" shows while the reply streams.`,
    sections: [
      {
        heading: 'Accessing your agent with injectAgentStore',
        sources: [{ path: 'src/app/features/connect-ag-ui/agent-status.component.ts' }],
      },
      {
        heading: 'Subscribing to AG-UI events',
        body: `Class members with no class around them, so it is kept outside the app build.`,
        sources: [{ path: 'src/app/doc-excerpts/connect-ag-ui/subscribe-to-events.ts', note: EXCLUDED }],
      },
      { heading: 'The proxy pattern', sources: code('backend-ag-ui', '03.ts', '04.ts') },
      { heading: 'How agents slot into the runtime', sources: code('backend-ag-ui', '05.ts') },
    ],
  },
};
