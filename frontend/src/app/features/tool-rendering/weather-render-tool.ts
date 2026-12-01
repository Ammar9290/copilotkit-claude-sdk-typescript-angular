/**
 * "Use `registerRenderToolCall` instead when the tool runs on the server",
 * verbatim:
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript/generative-ui/tool-rendering
 *
 * The page shows the call bare. The imports, and the function wrapping it so a
 * component can run it from an injection context, are this harness's only
 * additions.
 */
import { registerRenderToolCall } from '@copilotkit/angular';
import { z } from 'zod';

import { WeatherCardComponent } from './weather-card.component';

export function registerWeatherRenderTool(): void {
registerRenderToolCall({
  name: "getWeather",
  args: z.object({ city: z.string() }),
  component: WeatherCardComponent,
});
}
