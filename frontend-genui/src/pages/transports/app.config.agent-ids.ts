import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: wrapper
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }), // CHANGED: repo runtime (see app.config.ts)
    // Only some agents, as published. The chat talks to `default`, which is not listed, so it gets no catalog.
    provideGenerativeUI({ ui: standardUI, agentIds: ["shop"] }),
  ],
};
