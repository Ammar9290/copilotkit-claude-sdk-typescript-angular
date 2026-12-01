import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CustomAssistantMessageComponent } from "./custom-assistant-message.component";

@Component({
  selector: "app-support-chat",
  imports: [CopilotChat],
  template: `
    <copilot-chat
      [assistantMessageComponent]="assistantMessageComponent"
      assistantMessageClass="support-answer"
    />
  `,
})
export class SupportChatComponent {
  protected readonly assistantMessageComponent =
    CustomAssistantMessageComponent;
}
