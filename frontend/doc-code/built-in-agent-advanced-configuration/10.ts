const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  urlDownload: { // [!code highlight:4]
    allowedHosts: ["cdn.example.com", "*.example-uploads.com"],
    maxBytes: 10 * 1024 * 1024,
  },
});
