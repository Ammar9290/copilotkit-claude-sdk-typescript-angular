import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the provideGenerativeUI call
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { MyFallback } from "./my-fallback.component"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: wrapper
  providers: [
    // CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
    // "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
    // (Quickstart Claude agent); deepagents-js/react does the same.
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
    // "When a component fails", as published:
provideGenerativeUI({
  ui: shopUI,
  onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
  // A component with the inputs `message` and `componentId`, and
  // `retry` if it declares it.
  errorFallback: MyFallback,
}),
  ],
};
