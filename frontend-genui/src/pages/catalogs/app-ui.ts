// The page's "Combine catalogs" and "Export the catalog for other A2UI tools" snippets (Angular tab).
// ADDED: imports and the `cartUI` / `Hero` they use, which the page never defines.
import { Component, input } from "@angular/core";
import { z } from "zod";

@Component({ selector: "app-hero", template: `<h2>{{ title() }}</h2>` }) // ADDED: the page never defines Hero
export class Hero {
  readonly title = input.required<string>();
}

@Component({ selector: "app-cart-summary", template: `<p>{{ count() }} items · {{ "$" + total() }}</p>` }) // ADDED
export class CartSummary {
  readonly count = input.required<number>();
  readonly total = input.required<number>();
}

// ADDED: the page never defines cartUI.
const cartUI = createGenerativeUI({
  id: "acme/cart@1",
  components: {
    CartSummary: {
      component: CartSummary,
      description: "A one-line cart summary: item count and total price.",
      props: z.object({ count: z.number(), total: z.number() }),
    },
  },
});

// Combine catalogs, as published:
import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI, cartUI],
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});

// Export, as published, minus the file write:
import { exportA2UICatalog } from "@copilotkit/angular/generative-ui";

const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
// CHANGED: this module runs in the browser, which has no `fs`; the demo shows the JSON on the page instead of
// `fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2));`
export const exportedCatalogJson = JSON.stringify(catalog, null, 2);
