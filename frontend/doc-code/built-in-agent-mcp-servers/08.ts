const client = await createMCPClient({ transport });

let cachedTools: Awaited<ReturnType<typeof client.tools>> | null = null;
const warmupPromise = client.tools().then(tools => { cachedTools = tools; });

const provider = {
  async tools() {
    if (cachedTools) return cachedTools;
    await warmupPromise;
    return cachedTools!;
  },
};

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpClients: [provider], // [!code highlight]
});
