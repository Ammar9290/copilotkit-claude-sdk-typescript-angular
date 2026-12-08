import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the providers array
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: import not shown on the page
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED: import not shown on the page
import { shopUI } from "./shop-ui"; // ADDED: import not shown on the page

export const appConfig: ApplicationConfig = { // ADDED: wrapper around the page's providers array
providers: [
  // CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
  // "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
  // (Quickstart Claude agent); deepagents-js/react does the same.
  provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
  provideGenerativeUI({ ui: shopUI }),
],
};
