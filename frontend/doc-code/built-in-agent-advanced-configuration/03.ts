const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: "You are a customer support agent for Acme Corp. Be concise and helpful. Always check the knowledge base before answering.", // [!code highlight]
});
