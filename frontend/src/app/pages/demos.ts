/**
 * Chrome-free demo routes. Each host mounts exactly the doc code its route
 * documents — plus a `copilot-chat` when the doc component needs a
 * conversation beside it — under a thin back-bar, so a demo can be
 * screen-recorded on its own.
 *
 * Everything in this file is harness glue. The doc code lives in
 * `features/` and is imported unchanged.
 *
 * All demos share the application-root CopilotKit provider, so demos on the
 * same agent id show the same conversation.
 */
import { NgComponentOutlet } from '@angular/common';
import { Component, computed, inject, input, signal, type Type } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { DemoFrame } from '../components/demo-frame';
import { AccountContextComponent } from '../features/agent-readonly/account-context.component';
import { SelectionContextComponent } from '../features/agent-readonly/selection-context.component';
import { registerShowIncident } from '../features/components-as-tools/show-incident.tool';
import { AgentStatusComponent } from '../features/connect-ag-ui/agent-status.component';
import { TicketApprovalComponent } from '../features/headless-interrupts/ticket-approval.component';
import { ThreadListComponent } from '../features/headless-threads/thread-list.component';
import { HeadlessChatComponent } from '../features/headless-ui/headless-chat.component';
import { ApprovalToolsService } from '../features/hitl/approval-tools.service';
import { AppComponent as PopupSidebarComponent } from '../features/prebuilt-components/app.component';
import { SupportChatComponent } from '../features/prebuilt-components/support-chat.component';
import { App as QuickstartApp } from '../features/quickstart/app';
import { WorkspaceComponent } from '../features/shared-state/workspace.component';
import { DelegationLogComponent } from '../features/subagents/delegation-log.component';
import { SupportChatComponent as SlotsSupportChatComponent } from '../features/slots/support-chat.component';
import { ConversationsComponent } from '../features/threads-drawer/conversations.component';
import { registerWeatherFrontendTool } from '../features/tool-rendering/weather-frontend-tool';
import { registerWeatherRenderTool } from '../features/tool-rendering/weather-render-tool';
import { InterruptPanelComponent } from '../features/use-interrupt/interrupt-panel.component';
// ADDED (harness): Frontend Tools and the Built-in Agent pages' demos.
import { BackgroundChatComponent } from '../features/frontend-tools/background-chat.component';
import { AgentPickerChatComponent } from '../features/built-in-agent/agent-picker-chat.component';
import { ADVANCED_CONFIGURATION_AGENTS, MODEL_SELECTION_AGENTS } from '../features/built-in-agent/agent-options';

/** A feature strip above a chat that fills the rest of the frame. */
const SPLIT = 'flex h-full flex-col';
const STRIP = 'shrink-0 border-b border-slate-200 bg-slate-50 p-4 text-sm';
const CHAT = 'min-h-0 flex-1';

@Component({
  selector: 'app-quickstart-demo',
  imports: [QuickstartApp],
  template: `<app-root />`,
})
class QuickstartDemo {}

@Component({
  selector: 'app-prebuilt-demo',
  imports: [SupportChatComponent, PopupSidebarComponent],
  template: `
    <div class="h-full p-4">
      <app-support-chat />
      <app-root />
    </div>
  `,
})
class PrebuiltComponentsDemo {}

@Component({
  selector: 'app-css-demo',
  imports: [SupportChatComponent],
  template: `<div class="support-chat h-full p-4"><app-support-chat /></div>`,
})
class CssDemo {}

@Component({
  selector: 'app-slots-demo',
  imports: [SlotsSupportChatComponent],
  template: `<div class="h-full"><app-support-chat /></div>`,
})
class SlotsDemo {}

@Component({
  selector: 'app-headless-ui-demo',
  imports: [HeadlessChatComponent],
  template: `<div class="h-full overflow-auto p-4"><app-headless-chat /></div>`,
})
class HeadlessUiDemo {}

@Component({
  selector: 'app-threads-drawer-demo',
  imports: [ConversationsComponent],
  template: `<div class="h-full"><app-conversations /></div>`,
})
class ThreadsDrawerDemo {}

@Component({
  selector: 'app-headless-threads-demo',
  imports: [ThreadListComponent],
  template: `<div class="h-full overflow-auto p-4"><app-thread-list /></div>`,
})
class HeadlessThreadsDemo {}

@Component({
  selector: 'app-tool-based-demo',
  imports: [CopilotChat],
  template: `<div class="h-full"><copilot-chat /></div>`,
})
class ComponentsAsToolsDemo {
  constructor() {
    registerShowIncident();
  }
}

@Component({ selector: 'app-weather-frontend-tool-host', template: '' })
class WeatherFrontendToolHost {
  constructor() {
    registerWeatherFrontendTool();
  }
}

@Component({ selector: 'app-weather-render-tool-host', template: '' })
class WeatherRenderToolHost {
  constructor() {
    registerWeatherRenderTool();
  }
}

@Component({
  selector: 'app-tool-rendering-demo',
  imports: [CopilotChat, WeatherFrontendToolHost, WeatherRenderToolHost],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP} flex items-center gap-2" role="group" aria-label="Registration">
        <span class="font-medium text-slate-700">getWeather registered as:</span>
        <button
          type="button"
          class="rounded-md border px-2.5 py-1"
          [class.bg-white]="mode() === 'frontend'"
          [attr.aria-pressed]="mode() === 'frontend'"
          (click)="mode.set('frontend')"
        >
          Frontend tool
        </button>
        <button
          type="button"
          class="rounded-md border px-2.5 py-1"
          [class.bg-white]="mode() === 'render'"
          [attr.aria-pressed]="mode() === 'render'"
          (click)="mode.set('render')"
        >
          Render only
        </button>
      </div>
      @if (mode() === 'frontend') {
        <app-weather-frontend-tool-host />
      } @else {
        <app-weather-render-tool-host />
      }
      <div class="${CHAT}"><copilot-chat /></div>
    </div>
  `,
})
class ToolRenderingDemo {
  protected readonly mode = signal<'frontend' | 'render'>('frontend');
}

@Component({
  selector: 'app-shared-state-demo',
  imports: [CopilotChat, WorkspaceComponent],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP}"><app-workspace /></div>
      <div class="${CHAT}"><copilot-chat /></div>
    </div>
  `,
})
class SharedStateDemo {}

@Component({
  selector: 'app-agent-readonly-demo',
  imports: [CopilotChat, AccountContextComponent, SelectionContextComponent],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP}">
        <app-account-context />
        <app-selection-context />
      </div>
      <div class="${CHAT}"><copilot-chat /></div>
    </div>
  `,
})
class AgentReadonlyDemo {}

@Component({
  selector: 'app-hitl-demo',
  imports: [CopilotChat],
  providers: [ApprovalToolsService],
  template: `<div class="h-full"><copilot-chat /></div>`,
})
class HitlDemo {
  // Instantiating the service runs its constructor, which registers the tool.
  private readonly approvalTools = inject(ApprovalToolsService);
}

@Component({
  selector: 'app-use-interrupt-demo',
  imports: [CopilotChat, InterruptPanelComponent],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP}"><app-interrupt-panel /></div>
      <div class="${CHAT}"><copilot-chat /></div>
    </div>
  `,
})
class UseInterruptDemo {}

@Component({
  selector: 'app-headless-interrupts-demo',
  imports: [CopilotChat, TicketApprovalComponent],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP}"><app-ticket-approval /></div>
      <div class="${CHAT}"><copilot-chat agentId="ticketing" /></div>
    </div>
  `,
})
class HeadlessInterruptsDemo {}

@Component({
  selector: 'app-subagents-demo',
  imports: [CopilotChat, DelegationLogComponent],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP}"><app-delegation-log /></div>
      <div class="${CHAT}"><copilot-chat agentId="subagents" /></div>
    </div>
  `,
})
class SubagentsDemo {}

@Component({
  selector: 'app-custom-ag-ui-agent-demo',
  imports: [CopilotChat],
  template: `<div class="h-full"><copilot-chat agentId="echo" /></div>`,
})
class CustomAgUiAgentDemo {}

@Component({
  selector: 'app-ag-ui-demo',
  imports: [CopilotChat, AgentStatusComponent],
  template: `
    <div class="${SPLIT}">
      <div class="${STRIP}"><app-agent-status /></div>
      <div class="${CHAT}"><copilot-chat agentId="research-agent" /></div>
    </div>
  `,
})
class AgUiDemo {}

@Component({
  selector: 'app-frontend-tools-demo',
  imports: [BackgroundChatComponent],
  template: `<div class="h-full"><app-background-chat /></div>`,
})
class FrontendToolsDemo {}

@Component({
  selector: 'app-model-selection-demo',
  imports: [AgentPickerChatComponent],
  template: `<div class="h-full"><app-agent-picker-chat [agents]="agents" /></div>`,
})
class ModelSelectionDemo {
  protected readonly agents = MODEL_SELECTION_AGENTS;
}

@Component({
  selector: 'app-advanced-configuration-demo',
  imports: [AgentPickerChatComponent],
  template: `<div class="h-full"><app-agent-picker-chat [agents]="agents" /></div>`,
})
class AdvancedConfigurationDemo {
  protected readonly agents = ADVANCED_CONFIGURATION_AGENTS;
}

// ADDED (2026-12-08): Components and surfaces runs in its own app, frontend-genui/ (ng serve :4361):
// the page puts provideGenerativeUI in the ROOT providers, which here would change every other page.
// This route only forwards there.
@Component({
  selector: 'app-genui-components-demo',
  template: `<p class="p-4">This demo runs in <code>frontend-genui/</code> (:4361).</p>`,
})
class GenUiComponentsDemo {
  constructor() {
    if (typeof window !== 'undefined') window.location.replace('http://localhost:4361/');
  }
}

// ADDED (2026-12-08): the Components and surfaces sub-pages run in frontend-genui/ too, one path each
// (http://localhost:4361/<sub>). This host only forwards there, from the current URL.
@Component({
  selector: 'app-genui-subpage-demo',
  template: `<p class="p-4">This demo runs in <code>frontend-genui/</code> (:4361).</p>`,
})
class GenUiSubPageDemo {
  constructor() {
    if (typeof window !== 'undefined') {
      const sub = window.location.pathname.replace(/^\/generative-ui\/components\//, '').replace(/\/demo\/?$/, '');
      window.location.replace(`http://localhost:4361/${sub}`);
    }
  }
}

/** Doc route path → the host its `/demo` route mounts. */
export const DEMOS: Record<string, Type<unknown>> = {
  '/quickstart': QuickstartDemo,
  '/prebuilt-components': PrebuiltComponentsDemo,
  '/custom-look-and-feel/css': CssDemo,
  '/custom-look-and-feel/slots': SlotsDemo,
  '/custom-look-and-feel/headless-ui': HeadlessUiDemo,
  '/prebuilt-components/copilot-threads-drawer': ThreadsDrawerDemo,
  '/headless-threads': HeadlessThreadsDemo,
  '/generative-ui/tool-based': ComponentsAsToolsDemo,
  '/generative-ui/tool-rendering': ToolRenderingDemo,
  '/generative-ui/components': GenUiComponentsDemo, // ADDED (2026-12-08)
  '/generative-ui/components/surfaces': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/catalogs': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/standard-catalog': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/state-and-actions': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/theming': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/transports': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/markdown-mode': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/generative-ui/components/from-a2ui': GenUiSubPageDemo, // ADDED (2026-12-08)
  '/shared-state': SharedStateDemo,
  '/shared-state/agent-readonly': AgentReadonlyDemo,
  '/human-in-the-loop': HitlDemo,
  '/human-in-the-loop/useInterrupt': UseInterruptDemo,
  '/human-in-the-loop/headless': HeadlessInterruptsDemo,
  '/multi-agent/subagents': SubagentsDemo,
  '/frontend-tools': FrontendToolsDemo, // ADDED (harness)
  '/built-in-agent/model-selection': ModelSelectionDemo, // ADDED (harness)
  '/built-in-agent/advanced-configuration': AdvancedConfigurationDemo, // ADDED (harness)
  '/backend/custom-ag-ui-agent': CustomAgUiAgentDemo,
  '/backend/ag-ui': AgUiDemo,
};

@Component({
  selector: 'app-demo-page',
  imports: [DemoFrame, NgComponentOutlet],
  template: `
    <app-demo-frame [backTo]="path()">
      <ng-container *ngComponentOutlet="host()" />
    </app-demo-frame>
  `,
})
export default class DemoPage {
  /** Nav path of the owning doc route, from route data. */
  readonly path = input.required<string>();

  protected readonly host = computed(() => DEMOS[this.path()] ?? null);
}
