import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideCopilotKit } from '@copilotkit/angular';

import { routes } from './app.routes';

/**
 * One provider at the application root, so a conversation started on any demo
 * route continues on every other route.
 *
 * `provideCopilotKit({ runtimeUrl })` is the quickstart's "Connect to Copilot
 * Runtime" step, verbatim:
 * https://docs.copilotkit.ai/angular/claude-sdk-typescript
 * The router, hydration, and error-listener providers are this harness's.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideClientHydration(),
    provideCopilotKit({
      runtimeUrl: "http://localhost:8540/api/copilotkit", // CHANGED: harness port (doc: 8200), QA-RULES §4
    }),
  ],
};
