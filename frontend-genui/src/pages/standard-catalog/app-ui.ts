// The page's "Replace a component" snippet (Angular tab), as published, with "Add your own components"
// and "Drop components" folded into the same catalog (each part as published). Mounted at
// /standard-catalog/custom.
import { Component, input } from "@angular/core";
import {
  CopilotGenerativeUIChildren,
  createGenerativeUI,
  standardUI,
  type GenerativeUIChildren,
} from "@copilotkit/angular/generative-ui";
import { z } from "zod"; // ADDED: productSchema needs it

@Component({
  selector: "app-card",
  imports: [CopilotGenerativeUIChildren],
  template: `
    <div class="rounded-2xl border p-6 shadow-sm">
      <ng-container *copilotGenerativeUIChildren="child()" />
      <ng-container *copilotGenerativeUIChildren="children()" />
    </div>
  `,
})
export class MyCard {
  readonly child = input<GenerativeUIChildren>();
  readonly children = input<GenerativeUIChildren>();
}

// ADDED: "Add your own components" registers `ProductCard` with a `productSchema`, and defines neither.
const productSchema = z.object({ name: z.string(), price: z.number() });
@Component({
  selector: "app-own-product-card",
  template: `<article style="border:1px dashed #d97706;padding:8px"><h4>{{ name() }}</h4><p>{{ "$" + price() }}</p></article>`,
})
export class ProductCard {
  readonly name = input.required<string>();
  readonly price = input.required<number>();
}

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])], // "Drop components"
  overrides: { Card: { component: MyCard } },
  components: {
    ProductCard: { component: ProductCard, props: productSchema }, // "Add your own components"
  },
});
