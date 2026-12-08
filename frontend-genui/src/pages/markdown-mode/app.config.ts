import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the providers array
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED: wrapper
providers: [
  // CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
  // "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
  // (Quickstart Claude agent); deepagents-js/react does the same.
  provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
  provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
],
};
