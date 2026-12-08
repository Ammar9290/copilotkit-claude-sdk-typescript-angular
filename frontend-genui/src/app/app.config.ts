import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
// ADDED: the page's optional "Charts, maps and icons" step names these providers in prose only (no code block).
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8542/api/copilotkit" }), // CHANGED: harness port 8542 (doc: 8200), QA-RULES §4
    provideGenerativeUI({ ui: standardUI }),
    provideGenerativeUIChart(), // ADDED: optional step (prose)
    provideGenerativeUIMap(), // ADDED: optional step (prose)
    provideGenerativeUIIcons(), // ADDED: optional step (prose)
  ],
};
