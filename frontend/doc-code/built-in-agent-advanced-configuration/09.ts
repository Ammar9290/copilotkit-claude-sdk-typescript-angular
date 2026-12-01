const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  forwardSystemMessages: true,    // Forward system-role messages
  forwardDeveloperMessages: true, // Forward developer-role messages (as system messages)
});
