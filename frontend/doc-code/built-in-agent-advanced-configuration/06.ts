// Anthropic with adaptive thinking
const agent = new BuiltInAgent({
  model: "anthropic:claude-sonnet-4-6",
  providerOptions: { // [!code highlight:3]
    anthropic: { thinking: { type: "adaptive" }, effort: "high" },
  },
});
