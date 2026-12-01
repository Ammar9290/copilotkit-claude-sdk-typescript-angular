import { Component, computed, input } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Panel, SourceCode, TryIt } from '../components/ui';
import { DOC_PAGES } from '../lib/doc-pages';

/**
 * One page for every doc route. The route passes its nav path as `path` route
 * data; the header comes from nav-config and the body from doc-pages.
 */
@Component({
  selector: 'app-doc-page',
  imports: [RouteHeader, Panel, SourceCode, TryIt],
  template: `
    <app-route-header [path]="path()" />

    @let page = content();
    @if (page) {
      <div class="space-y-6">
        @if (page.tryIt) {
          <ui-try-it>
            <p class="mt-1 text-slate-700" [innerHTML]="page.tryIt"></p>
          </ui-try-it>
        }

        @for (section of page.sections; track section.heading) {
          <ui-panel [heading]="section.heading">
            @if (section.body) {
              <p class="mb-3 text-sm text-slate-700" [innerHTML]="section.body"></p>
            }
            <div class="space-y-4">
              @for (source of section.sources ?? []; track source.path) {
                <ui-source [path]="source.path" [note]="source.note" />
              }
            </div>
          </ui-panel>
        }
      </div>
    }
  `,
})
export default class DocPage {
  /** Nav path of the route, from route data. */
  readonly path = input.required<string>();

  protected readonly content = computed(() => DOC_PAGES[this.path()]);
}
