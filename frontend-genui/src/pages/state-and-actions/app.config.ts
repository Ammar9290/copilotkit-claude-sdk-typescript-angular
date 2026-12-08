import { ApplicationConfig } from "@angular/core"; // ADDED: the page gives no provider code; the Catalogs page's
import { provideCopilotKit } from "@copilotkit/angular"; // providers are used with this page's catalog
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { shopUI } from "./shop-ui";

export const appConfig: ApplicationConfig = {
  providers: [
    // CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
    // "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
    // (Quickstart Claude agent); deepagents-js/react does the same.
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
    provideGenerativeUI({ ui: shopUI }),
  ],
};
