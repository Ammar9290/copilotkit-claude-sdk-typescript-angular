// "Convert a custom catalog", After, Angular tab, as published.
import { Component, input } from "@angular/core"; // ADDED
import { z } from "zod"; // ADDED: import not shown

// ADDED: the page's renderers `Airport` and `Arrow` ("Your renderers stay as they are") are never shown.
@Component({
  selector: "app-airport",
  template: `<div style="text-align:center"><strong style="font-size:20px">{{ code() }}</strong><div style="font-size:12px">{{ city() }}</div></div>`,
})
export class Airport {
  readonly code = input.required<string>();
  readonly city = input.required<string>();
}
@Component({ selector: "app-arrow", template: `<span style="font-size:20px">→</span>` }) // ADDED
export class Arrow {}

import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
