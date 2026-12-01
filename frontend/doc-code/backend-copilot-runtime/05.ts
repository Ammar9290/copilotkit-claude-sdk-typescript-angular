import { BuiltInAgent } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // Frontend components use this agent unless given another agentId.
    default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
  },
});
