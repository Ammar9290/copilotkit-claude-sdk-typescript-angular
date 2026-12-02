/**
 * "Pass the class as `component` when the tool runs in the browser", verbatim:
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/generative-ui/tool-rendering
 *
 * The page shows the call bare. The imports, and the function wrapping it so a
 * component can run it from an injection context, are this harness's only
 * additions. The handler fetches `/api/weather`, which the page never defines
 * (FINDINGS.md minor note); the harness ADDED a stub for it in src/server.ts. The call is kept as published.
 */
import { registerFrontendTool } from '@copilotkit/angular';
import { z } from 'zod';

import { WeatherCardComponent } from './weather-card.component';

export function registerWeatherFrontendTool(): void {
registerFrontendTool({
  name: "getWeather",
  description: "Get the current weather for a city",
  parameters: z.object({ city: z.string() }),
  component: WeatherCardComponent,
  handler: async ({ city }, { signal }) => {
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`, {
      signal,
    });
    return response.text();
  },
});
}
