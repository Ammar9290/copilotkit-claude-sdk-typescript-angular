// HARNESS: the Surfaces demo's root component: a shop page with the page's three kinds of target
// (featured, one recommendations-<id> per product, sidebar-notes with autoScroll off) next to the chat.
import { Component, ViewEncapsulation, signal } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui";
import { PRODUCTS, connectProducts } from "../_shared/products";
import { appConfig } from "./app.config";
import { FeaturedProducts } from "./featured-products.component";
import { ProductPage } from "./product-page.component";

@Component({
  selector: "app-root",
  imports: [CopilotChat, CopilotGenerativeUISurface, FeaturedProducts, ProductPage],
  encapsulation: ViewEncapsulation.None,
  // The page's CSS for a sticky header, as published:
  styles: `
[data-generative-ui-surface] {
  scroll-margin-top: 6rem;
}
`,
  template: `
    <div style="display:grid;grid-template-columns:1fr 420px;height:100vh">
      <main style="overflow:auto;padding:16px">
        <h2>Featured</h2>
        <app-featured-products [products]="products" />
        <h2>Products</h2>
        @for (product of selected(); track product.id) {
          <section style="border:1px solid #e2e8f0;padding:8px;margin-bottom:8px">
            <strong>{{ product.name }}</strong>
            <p style="font-size:12px">You might also like</p>
            <app-product-page [product]="product" />
          </section>
        }
        <h2>Notes</h2>
        <copilot-generative-ui-surface id="sidebar-notes" [autoScroll]="false" />
      </main>
      <copilot-chat />
    </div>
  `,
})
export class App {
  protected readonly products = PRODUCTS;
  protected readonly selected = signal(PRODUCTS.slice(0, 2));
  constructor() {
    connectProducts(); // ADDED: NOT DOC CODE, product data for "a product of a tool result"
  }
}

export { appConfig };
