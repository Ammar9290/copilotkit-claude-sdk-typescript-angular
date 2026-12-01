/**
 * Copilot Runtime for this harness.
 *
 * Shape comes from the Angular quickstart's Node runtime server
 * (https://docs.copilotkit.ai/angular/claude-sdk-typescript/quickstart), with
 * the agent bound to the Claude Agent SDK TypeScript backend in `../backend` —
 * the Angular + Claude Agent SDK TypeScript quickstart defers the backend step
 * to "register this backend as the `default` agent".
 *
 * That backend exposes a plain AG-UI endpoint: `ClaudeAgentAdapter` from
 * `@ag-ui/claude-agent-sdk` streams AG-UI events, and backend/main.ts serves
 * them from a single Express `POST /` as SSE. The quickstart's runtime snippet
 * binds it with the generic `HttpAgent` from `@ag-ui/client`, so that is the
 * binding here too; there is no Claude Agent SDK TypeScript-specific
 * server-side wrapper to import.
 *
 * `default`, `support`, `ticketing` and `research-agent` all resolve to the
 * same Claude Agent SDK TypeScript process. The extra keys exist only so the
 * doc snippets that name them run verbatim: `agentId="support"` (Prebuilt
 * Components, Threads Drawer, Headless Threads), `injectAgentStore("ticketing")`
 * (Headless Interrupts) and `injectAgentStore("research-agent")` (Connect
 * AG-UI agents). The frontend can only address an agent by its key here:
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/copilot-runtime#which-name-identifies-an-agent
 *
 * `echo` is the `EchoAgent` from "Write your own AG-UI agent", in
 * `lib/echo-agent.ts` verbatim. The page registers it as `default` with an
 * `InMemoryAgentRunner`; an Intelligence runtime rejects a `runner`, and
 * `default` is taken, so here it is registered under its own key instead.
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/custom-ag-ui-agent
 *
 * `a2ui: {}` enables A2UIMiddleware for every registered agent, per
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/backend/copilot-runtime#a2ui
 *
 * `CopilotKitIntelligence`, `intelligence` and `identifyUser` are the
 * TypeScript tab of "Connect your runtime", verbatim:
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/intelligence/quickstart
 * The guide never defines `authenticateApplicationUser`; the fixed local user
 * below is this harness's only addition. `CPK_INTELLIGENCE_API_KEY` comes from
 * `npx copilotkit@latest project select`, which writes it to `.env`.
 */
import { createServer } from 'node:http';
import {
  CopilotKitIntelligence,
  CopilotRuntime,
} from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from '@copilotkit/runtime/v2/node';
import { HttpAgent } from '@ag-ui/client';

import { EchoAgent } from './lib/echo-agent';
// ADDED: the sidebar's Built-in Agent pages (Model Selection, Advanced Configuration) show only
// `new BuiltInAgent({...})` snippets; each runnable one is registered on its own runtime below.
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import * as advancedConfiguration from './agents/advanced-configuration';
import * as modelSelection from './agents/model-selection';

// backend/main.ts mounts the Claude Agent SDK TypeScript AG-UI endpoint on
// POST / and binds port 8000.
const agentUrl = process.env['CLAUDE_AGENT_URL'] ?? 'http://localhost:8000/';

// Not from the guide: it leaves `authenticateApplicationUser` to the app.
// This harness has no user accounts, so it returns the fixed identity the
// guide allows for "a local, single-user demo". Replace before production.
async function authenticateApplicationUser(
  _request: Request,
): Promise<{ id: string; name: string } | null> {
  return { id: 'local-user', name: 'Local user' };
}

// Create the Intelligence client with your project API key. Keep this key on the server.
const intelligence = new CopilotKitIntelligence({
  apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
});

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: agentUrl }),
    support: new HttpAgent({ url: agentUrl }),
    ticketing: new HttpAgent({ url: agentUrl }),
    'research-agent': new HttpAgent({ url: agentUrl }),
    echo: new EchoAgent(),
    // Not from the docs: the Sub-agents demo's supervisor loop
    // (backend/src/agent/subagents-server.ts, POST /subagents).
    subagents: new HttpAgent({ url: new URL('subagents', agentUrl).toString() }),
  },
  a2ui: {},
  // Pass the Intelligence client to the runtime
  intelligence,
  // Identify the user from a verified session or token
  identifyUser: async (request) => {
    const user = await authenticateApplicationUser(request);
    if (!user) throw new Error("Unauthorized");
    return { id: user.id, name: user.name };
  },
});

// ADDED: runtime for the Built-in Agent pages' snippets (no Intelligence), served on the same port
// under /api/copilotkit-builtin. Models as the doc writes them (OpenAI ones on gpt-6-luna).
const builtInAgentRuntime = new CopilotRuntime({
  agents: {
    'model-openai': modelSelection.openAi(),
    'model-anthropic': modelSelection.anthropic(),
    'model-google': modelSelection.google(),
    'model-minimax': modelSelection.miniMax(),
    'model-api-key': modelSelection.apiKeyInConfiguration(),
    'model-openrouter': modelSelection.openRouter(),
    'adv-tool-choice': advancedConfiguration.toolChoice(),
    'adv-system-prompt': advancedConfiguration.systemPrompt(),
    'adv-generation': advancedConfiguration.generationParameters(),
    'adv-openai-reasoning': advancedConfiguration.openAiReasoningEffort(),
    'adv-anthropic-thinking': advancedConfiguration.anthropicAdaptiveThinking(),
    'adv-overridable': advancedConfiguration.overridableProperties(),
    'adv-message-forwarding': advancedConfiguration.messageForwarding(),
    'adv-url-download': advancedConfiguration.urlAttachments(),
  } as Record<string, BuiltInAgent>,
});

const port = Number(process.env['PORT'] ?? 8200); // harness sets PORT=8540 (doc's own override, QA-RULES §4)

const listener = createCopilotNodeListener({
  runtime,
  basePath: '/api/copilotkit',
  cors: true,
});
// ADDED: second listener for the Built-in Agent pages, routed by path.
const builtInAgentListener = createCopilotNodeListener({
  runtime: builtInAgentRuntime,
  basePath: '/api/copilotkit-builtin',
  cors: true,
});

createServer((req, res) =>
  req.url?.startsWith('/api/copilotkit-builtin')
    ? builtInAgentListener(req, res)
    : listener(req, res),
).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
  console.log(`Claude Agent SDK TypeScript agent: ${agentUrl}`);
});
