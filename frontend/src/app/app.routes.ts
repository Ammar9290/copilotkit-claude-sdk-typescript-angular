import { Routes } from '@angular/router';

import { AppChrome } from './components/app-chrome';
import { ALL_ROUTES, demoPath } from './lib/nav-config';

/**
 * Generated from nav-config, so a route exists exactly when the nav lists it.
 *
 * Doc routes render inside the sidebar chrome; demo routes render outside it,
 * so a demo can be screen-recorded with no page furniture. Both receive their
 * nav path as the `path` input (route data + component input binding).
 */
const PAGE_OVERRIDES: Record<string, Routes[number]['loadComponent']> = {
  '/': () => import('./pages/introduction'),
  '/doc-sync': () => import('./pages/doc-sync'),
};

const demoRoutes: Routes = ALL_ROUTES.flatMap((route) => {
  const demo = demoPath(route);
  if (!demo) return [];
  return [
    {
      path: demo.slice(1),
      loadComponent: () => import('./pages/demos'),
      data: { path: route.path },
    },
  ];
});

const docRoutes: Routes = ALL_ROUTES.map((route) => ({
  path: route.path.slice(1),
  loadComponent: PAGE_OVERRIDES[route.path] ?? (() => import('./pages/doc-page')),
  data: { path: route.path },
}));

export const routes: Routes = [
  ...demoRoutes,
  {
    path: '',
    component: AppChrome,
    children: [
      ...docRoutes,
      { path: 'status', loadComponent: () => import('./pages/status') },
      { path: '**', redirectTo: '' },
    ],
  },
];
