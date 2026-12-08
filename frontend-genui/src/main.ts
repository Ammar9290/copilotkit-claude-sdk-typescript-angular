import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// HARNESS (2026-12-08): the Components and surfaces sub-pages (Surfaces, Catalogs, ...) live in this
// app too. Each one puts its own provideGenerativeUI in the ROOT providers, as its Angular tab says,
// and that is root-only, so the page is picked by path before bootstrap: one root config per page,
// each in src/pages/<sub>/. "/" is still the main page, unchanged.
import type { ApplicationConfig, Type } from '@angular/core';
type SubPage = { App: Type<unknown>; appConfig: ApplicationConfig };
const SUB_PAGES: Record<string, () => Promise<SubPage>> = {
  '/surfaces': () => import('./pages/surfaces/main'),
  '/catalogs': () => import('./pages/catalogs/main'),
  '/standard-catalog': () => import('./pages/standard-catalog/main'),
  '/standard-catalog/custom': () => import('./pages/standard-catalog/main-custom'),
  '/state-and-actions': () => import('./pages/state-and-actions/main'),
  '/theming': () => import('./pages/theming/main'),
  '/transports': () => import('./pages/transports/main'),
  '/transports/markdown': () => import('./pages/transports/main-markdown'),
  '/transports/agent-ids': () => import('./pages/transports/main-agent-ids'),
  '/markdown-mode': () => import('./pages/markdown-mode/main'),
  '/markdown-mode/own-prompt': () => import('./pages/markdown-mode/main-own-prompt'),
  '/from-a2ui': () => import('./pages/from-a2ui/main'),
};
const subPage = SUB_PAGES[location.pathname.replace(/\/+$/, '')];

if (subPage) {
  subPage()
    .then((page) => bootstrapApplication(page.App, page.appConfig))
    .catch((err) => console.error(err));
} else {
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
}
