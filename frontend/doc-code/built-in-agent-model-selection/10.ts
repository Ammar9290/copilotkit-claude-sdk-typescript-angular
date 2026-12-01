import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai"; // [!code highlight]

const openai = createOpenAI({
  // [!code highlight]
  apiKey: process.env.OPENAI_API_KEY, // [!code highlight]
}); // [!code highlight]

const agent = new BuiltInAgent({
  model: openai("my-fine-tuned-model"), // [!code highlight]
});
