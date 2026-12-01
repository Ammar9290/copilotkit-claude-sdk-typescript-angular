const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  temperature: 0.5,
  overridableProperties: ["model", "temperature", "prompt"], // [!code highlight]
});
