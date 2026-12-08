// HARNESS: the Catalogs demo's root component. The page gives the catalog (shop-ui.ts) and the providers
// (app.config.ts); the chat is the main page's `<copilot-chat />`. The side panel shows exportA2UICatalog(appUI).
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { connectProducts } from "../_shared/products";
import { exportedCatalogJson } from "./app-ui";
import { appConfig } from "./app.config";

@Component({
  selector: "app-root",
  imports: [CopilotChat],
  template: `
    <div style="display:grid;grid-template-columns:1fr 360px;height:100vh">
      <copilot-chat />
      <aside style="overflow:auto;border-left:1px solid #e2e8f0;padding:8px;font-size:11px">
        <strong>exportA2UICatalog(appUI)</strong>
        <pre>{{ json }}</pre>
      </aside>
    </div>
  `,
})
export class App {
  protected readonly json = exportedCatalogJson;
  constructor() {
    connectProducts(); // ADDED: NOT DOC CODE, product data for "a product of a tool result"
  }
}

export { appConfig };
