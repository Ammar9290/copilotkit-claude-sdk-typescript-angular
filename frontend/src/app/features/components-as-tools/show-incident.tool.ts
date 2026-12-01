/**
 * The `registerComponent` call from "Components as Tools", verbatim:
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/generative-ui/tool-based
 *
 * The page shows the call bare. The imports, and the function wrapping it so a
 * component can run it from an injection context, are this harness's only
 * additions.
 */
import { registerComponent } from '@copilotkit/angular';
import { z } from 'zod';

import { IncidentCardComponent } from './incident-card.component';

export function registerShowIncident(): void {
registerComponent({
  name: "show_incident",
  description: "Show one incident from the incident table.",
  parameters: z.object({
    id: z.string().describe("The incident id, such as INC-4711"),
    severity: z.string().describe("One of sev1, sev2, sev3"),
  }),
  component: IncidentCardComponent,
});
}
