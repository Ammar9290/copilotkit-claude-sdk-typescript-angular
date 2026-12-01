const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  maxSteps: 5, // [!code highlight]
  tools: [searchDocs, createTicket, getUser],
});
