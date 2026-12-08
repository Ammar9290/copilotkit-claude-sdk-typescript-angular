// The Transports page's three Angular snippets, one app config each (the page picks one per app):
//   /transports             tool transport (this file)
//   /transports/markdown    markdown transport (main-markdown.ts)
//   /transports/agent-ids   only some agents (main-agent-ids.ts)
import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the provideGenerativeUI calls
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: wrapper
  providers: [
    // CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
    // "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
    // (Quickstart Claude agent); deepagents-js/react does the same.
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
    // Tool transport, as published:
    provideGenerativeUI({ ui: standardUI }),
  ],
};
