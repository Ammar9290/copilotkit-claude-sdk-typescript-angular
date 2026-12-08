import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the two provider calls
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { appUI } from "./app-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: wrapper
  providers: [
// Before and after, After, as published:
// CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
// "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
// (Quickstart Claude agent); deepagents-js/react does the same.
provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
provideGenerativeUI({ ui: appUI }),
  ],
};
