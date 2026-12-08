// ADDED: the page injects a `CartStore` from "./cart.store" (items(), addItem()) and never shows it.
import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class CartStore {
  readonly items = signal<{ productId: string; quantity: number }[]>([]);

  addItem(productId: string, quantity: number) {
    this.items.update((items) => {
      const hit = items.find((item) => item.productId === productId);
      return hit
        ? items.map((item) => (item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item))
        : [...items, { productId, quantity }];
    });
  }
}
