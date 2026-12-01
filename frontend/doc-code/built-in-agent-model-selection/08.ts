const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  apiKey: process.env.MY_OPENAI_KEY, // [!code highlight]
});
