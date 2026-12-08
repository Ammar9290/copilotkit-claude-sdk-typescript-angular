// HARNESS: the Standard catalog demo's root component: the main page's `<copilot-chat />`.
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
