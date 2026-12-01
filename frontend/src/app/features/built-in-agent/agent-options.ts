/**
 * ADDED (harness): the agent configurations the Model Selection and Advanced Configuration demos bind to.
 * Every `id` is an agent key that `server.ts` registers from a verbatim snippet in `agents/`.
 * Ported from the built-in-agent/angular harness.
 */
import type { AgentOption } from './agent-picker-chat.component';

/** `/api/copilotkit-builtin` on the harness runtime. */
export const BUILT_IN = 'http://localhost:8540/api/copilotkit-builtin'; // CHANGED: harness port (doc: 8200), QA-RULES §4

export const MODEL_SELECTION_AGENTS: AgentOption[] = [
  { id: 'model-openai', runtimeUrl: BUILT_IN, section: 'OpenAI', prompt: 'Which model are you?' },
  {
    id: 'model-anthropic',
    runtimeUrl: BUILT_IN,
    section: 'Anthropic',
    prompt: 'Which model are you?',
    expect: 'needs ANTHROPIC_API_KEY in the runtime environment; without it the chat shows no reply and the error is only in the runtime log.',
  },
  {
    id: 'model-google',
    runtimeUrl: BUILT_IN,
    section: 'Google',
    prompt: 'Which model are you?',
    expect: 'needs GOOGLE_API_KEY (verified to be read). When it is missing, the error names GOOGLE_GENERATIVE_AI_API_KEY instead.',
  },
  {
    id: 'model-minimax',
    runtimeUrl: BUILT_IN,
    section: 'MiniMax',
    prompt: 'Which model are you?',
    expect: 'needs MINIMAX_API_KEY.',
  },
  {
    id: 'model-api-key',
    runtimeUrl: BUILT_IN,
    section: 'OpenAI-compatible endpoints — apiKey',
    prompt: 'Say hello.',
    expect: 'reads MY_OPENAI_KEY. Unset, it falls back to OPENAI_API_KEY (verified), so a reply does not prove the key was used.',
  },
  {
    id: 'model-openrouter',
    runtimeUrl: BUILT_IN,
    section: 'OpenRouter, proxies, and bring-your-own LLM',
    prompt: 'Which model are you?',
    expect: 'needs OPENROUTER_API_KEY. Unset, createOpenAI falls back to OPENAI_API_KEY and sends your OpenAI key to openrouter.ai, which rejects it.',
  },
];

export const ADVANCED_CONFIGURATION_AGENTS: AgentOption[] = [
  { id: 'adv-tool-choice', runtimeUrl: BUILT_IN, section: 'Tool choice', prompt: 'Say hello.' },
  {
    id: 'adv-system-prompt',
    runtimeUrl: BUILT_IN,
    section: 'System prompt',
    prompt: 'Who do you work for?',
  },
  {
    id: 'adv-generation',
    runtimeUrl: BUILT_IN,
    section: 'Generation parameters',
    prompt: 'Write one sentence about Angular.',
    expect: 'a reply. On gpt-6-luna the runtime log shows the AI SDK dropping temperature, topP, topK, presencePenalty, frequencyPenalty, stopSequences, and seed — the page names only topK.',
  },
  {
    id: 'adv-openai-reasoning',
    runtimeUrl: BUILT_IN,
    section: 'Provider-specific options — OpenAI',
    prompt: 'How many r are in strawberry?',
  },
  {
    id: 'adv-anthropic-thinking',
    runtimeUrl: BUILT_IN,
    section: 'Provider-specific options — Anthropic',
    prompt: 'How many r are in strawberry?',
    expect: 'needs ANTHROPIC_API_KEY.',
  },
  {
    id: 'adv-overridable',
    runtimeUrl: BUILT_IN,
    section: 'Overridable properties',
    prompt: 'Which model are you?',
    // The page's React snippet: properties={{ model: "anthropic:claude-sonnet-4-6" }}
    properties: { model: 'anthropic:claude-sonnet-4-6' },
    expect: 'the frontend overrides model with Anthropic, so this needs ANTHROPIC_API_KEY.',
  },
  {
    id: 'adv-message-forwarding',
    runtimeUrl: BUILT_IN,
    section: 'Message forwarding',
    prompt: 'Say hello.',
  },
  {
    id: 'adv-url-download',
    runtimeUrl: BUILT_IN,
    section: 'URL attachments',
    prompt: 'Attach an image by URL, then ask what it shows.',
    expect: 'urlDownload applies only to an attachment given by URL. A URL typed into the message is plain text and is never downloaded.',
  },
];
