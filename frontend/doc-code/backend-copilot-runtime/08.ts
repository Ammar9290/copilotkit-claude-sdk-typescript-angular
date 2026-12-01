import { basicCatalog } from "@copilotkit/angular/a2ui";

provideCopilotKit({
  runtimeUrl: "/api/copilotkit",
  a2ui: { catalog: basicCatalog, theme: myCustomTheme },
})
