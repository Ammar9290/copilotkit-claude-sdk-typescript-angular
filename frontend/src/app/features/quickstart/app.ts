import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular"; // [!code highlight]

@Component({
  selector: "app-root",
  imports: [CopilotChat], // [!code highlight]
  template: `
    <!-- [!code highlight:3] -->
    <div style="height: 100vh">
      <copilot-chat />
    </div>
  `,
})
export class App {}
