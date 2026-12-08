// src/app/shop-ui.ts. CHANGED: the page publishes `shopUI` twice (once with `state` + `bind`, once with
// `functions` + `events`) and a `CheckoutForm` entry with `writable`. One app has one catalog, so they are
// merged here, every key as published.
import { z } from "zod"; // ADDED: imports not shown
import { createGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { CheckoutForm } from "./checkout-form.component"; // ADDED
import { ProductCard } from "./product-card.component"; // ADDED

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
CheckoutForm: {
  component: CheckoutForm,
  props: z.object({ email: z.string().optional() }),
  writable: ["email"],
},
  },
});
