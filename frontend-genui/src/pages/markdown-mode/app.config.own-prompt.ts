// "Build your own prompt", Angular tab: /markdown-mode/own-prompt.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: wrapper
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }), // CHANGED: repo runtime (see app.config.ts)
    provideGenerativeUI({ ui: standardUI, transport: "markdown", sendContext: false }),
  ],
};
