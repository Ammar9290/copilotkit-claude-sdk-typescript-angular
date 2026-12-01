import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai"; // [!code highlight]

// OpenRouter: one key, hundreds of models behind an OpenAI-compatible API
const openrouter = createOpenAI({
  // [!code highlight]
  apiKey: process.env.OPENROUTER_API_KEY, // [!code highlight]
  baseURL: "https://openrouter.ai/api/v1", // [!code highlight]
}); // [!code highlight]

const agent = new BuiltInAgent({
  model: openrouter.chat("anthropic/claude-sonnet-4-6"), // [!code highlight]
});
