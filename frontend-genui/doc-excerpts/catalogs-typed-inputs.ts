// The Catalogs page's "Type your components" snippet (Angular tab), verbatim. Kept out of the build on
// purpose: it shows a type error (`color` is not a prop of ProductCard), so compiling it stops ng serve.
import type { GenerativeUIComponentInputs } from "@copilotkit/angular/generative-ui";

type ProductCardInputs = GenerativeUIComponentInputs<typeof shopUI, "ProductCard">;

export class ProductCard {
  readonly price = input.required<ProductCardInputs["price"]>(); // number
  readonly color = input<ProductCardInputs["color"]>(); // type error: not a prop of ProductCard
}
