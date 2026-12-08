import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the provideGenerativeUI call
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart"; // ADDED: Standard catalog prose step
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons"; // ADDED: Standard catalog prose step

export const appConfig: ApplicationConfig = { // ADDED: wrapper
  providers: [
    // CHANGED: the repo's own runtime (frontend/server.ts :8540, the Quickstart's Claude `default` agent; doc:
    // "/api/copilotkit"). The React harness points these sub-pages at its own runtime /api/copilotkit too
    // (Quickstart Claude agent); deepagents-js/react does the same.
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }),
provideGenerativeUI({
  ui: standardUI,
  theme: {
    "--a2ui-color-accent": "#d97706",
    "--a2ui-font-family": "Inter, sans-serif",
    "--a2ui-radius-md": "10px",
  },
}),
    provideGenerativeUIChart(), // ADDED
    provideGenerativeUIIcons(), // ADDED
  ],
};
