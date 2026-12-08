// HARNESS: the State and actions demo's root component: the cart (app state) beside the chat, with the
// page's CartState and CartActions mounted.
import { Component, inject } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { PRODUCTS, connectProducts } from "../_shared/products";
import { appConfig } from "./app.config";
import { CartActions } from "./cart-actions.component";
import { CartState } from "./cart-state.component";
import { CartStore } from "./cart.store";

@Component({
  selector: "app-root",
  imports: [CopilotChat, CartState, CartActions],
  template: `
    <app-cart-state />
    <app-cart-actions />
    <div style="display:grid;grid-template-columns:280px 1fr;height:100vh">
      <aside style="border-right:1px solid #e2e8f0;padding:12px;font-size:13px" data-testid="cart">
        <strong>Cart (app state)</strong>
        @for (item of cart.items(); track item.productId) {
          <div>{{ nameOf(item.productId) }} × {{ item.quantity }}</div>
        } @empty {
          <p>Empty.</p>
        }
        @for (p of products.slice(0, 3); track p.id) {
          <button (click)="cart.addItem(p.id, 1)" style="margin:2px;font-size:11px">+ {{ p.name }}</button>
        }
      </aside>
      <copilot-chat />
    </div>
  `,
})
export class App {
  protected readonly cart = inject(CartStore);
  protected readonly products = PRODUCTS;
  protected nameOf(id: string) {
    return PRODUCTS.find((p) => p.id === id)?.name ?? id;
  }
  constructor() {
    connectProducts(); // ADDED: NOT DOC CODE, product ids for ProductCard
  }
}

export { appConfig };
