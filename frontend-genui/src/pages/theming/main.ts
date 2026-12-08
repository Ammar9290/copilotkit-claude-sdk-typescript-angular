// HARNESS: the Theming demo's root component: the main page's `<copilot-chat />`. The page's dark-mode
// script is in src/index.html, as the page says.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { appConfig } from "./app.config";

@Component({
  selector: "app-root",
  imports: [CopilotChat],
  template: `<copilot-chat />`,
})
export class App {}

export { appConfig };
