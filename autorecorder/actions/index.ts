/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take (the Quickstart).
 * Claude Agent SDK (TypeScript) + Angular (CLT). Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runAgentReadonlyAction,
  runCssAction,
  runFrontendToolsAction,
  runHeadlessThreadsAction,
  runHeadlessUiAction,
  runHitlPageAction,
  runInterruptAction,
  runPrebuiltAction,
  runSharedStatePageAction,
  runSlotsAction,
  runSubagentsPageAction,
  runThreadsDrawerAction,
  runToolBasedAction,
  runToolRenderingAction,
  runGenUiSubPageAction,
} from './clt.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'generative-ui-components-surfaces': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-catalogs': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-standard-catalog': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-state-and-actions': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-theming': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-transports': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-markdown-mode': runGenUiSubPageAction, // ADDED (2026-12-08)
  'generative-ui-components-from-a2ui': runGenUiSubPageAction, // ADDED (2026-12-08)
  'prebuilt-components': runPrebuiltAction,
  'clf-css': runCssAction,
  'clf-slots': runSlotsAction,
  'clf-headless-ui': runHeadlessUiAction,
  'threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'frontend-tools': runFrontendToolsAction,
  'gen-ui-tool-based': runToolBasedAction,
  'gen-ui-tool-rendering': runToolRenderingAction,
  'shared-state': runSharedStatePageAction,
  'agent-readonly': runAgentReadonlyAction,
  'human-in-the-loop': runHitlPageAction,
  'use-interrupt': runInterruptAction,
  'headless-interrupts': runInterruptAction,
  'multi-agent-subagents': runSubagentsPageAction,
};

// server-tools / model-selection / advanced-configuration: app-agent-picker-chat preselects its first
// option (linkedSignal), so the standard prompt-and-reply take needs no agent-select step.

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // ng serve loads lazy route chunks on demand, so markup can be on screen before it is wired.
  await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
