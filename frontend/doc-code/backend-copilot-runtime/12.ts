import { ApplicationConfig } from "@angular/core";
import { HttpAgent } from "@ag-ui/client";
import { provideCopilotKit } from "@copilotkit/angular";

const localAgent = new HttpAgent({
  url: "http://localhost:8000",
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({
      agents: { "my-agent": localAgent },
    }),
  ],
};
