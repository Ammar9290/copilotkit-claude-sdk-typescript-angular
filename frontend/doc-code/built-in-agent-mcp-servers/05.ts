const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpServers: [
    { type: "http", url: "https://staging.example.com/mcp", name: "staging" }, // [!code highlight]
    { type: "http", url: "https://prod.example.com/mcp", name: "production" }, // [!code highlight]
  ],
});
// Both servers expose `search`, so the model sees `staging_search` and `production_search`.
