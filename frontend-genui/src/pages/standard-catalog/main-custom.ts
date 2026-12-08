// HARNESS: /standard-catalog/custom: the same chat on `appUI` (extend + omit + override) instead of
// `standardUI`, so the page's customising snippets run too.
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";
import { appUI } from "./app-ui";
export { App } from "./main";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8540/api/copilotkit" }), // CHANGED: repo runtime (see app.config.ts)
    provideGenerativeUI({ ui: appUI }),
    provideGenerativeUIChart(), // ADDED: prose step
    provideGenerativeUIIcons(), // ADDED: prose step
  ],
};
