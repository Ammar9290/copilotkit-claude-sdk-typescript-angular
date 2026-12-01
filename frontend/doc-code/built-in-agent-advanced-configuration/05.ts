// OpenAI reasoning models (`gpt-6-luna`) with reasoning effort
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  providerOptions: { // [!code highlight:3]
    openai: { reasoningEffort: "high" },
  },
});
