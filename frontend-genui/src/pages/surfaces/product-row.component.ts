// ADDED: the page imports `ProductRow` from "./product-row.component" and never shows it. The static row
// the surface shows until the agent renders into it, and again after the agent deletes its surface.
import { Component, input } from "@angular/core";
import type { Product } from "../_shared/products";

@Component({
  selector: "app-product-row",
  template: `
    <div style="display:flex;gap:8px">
      @for (p of products(); track p.id) {
        <div style="border:1px dashed #94a3b8;padding:6px;font-size:12px;width:120px">
          <div>{{ p.name }}</div>
          <div>{{ "$" + p.price }}</div>
        </div>
      }
    </div>
  `,
})
export class ProductRow {
  readonly products = input.required<Product[]>();
}
