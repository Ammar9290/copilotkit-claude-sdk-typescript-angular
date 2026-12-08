// HARNESS: the Adopt from A2UI demo's root component (the "After" setup): `<copilot-chat />`.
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
