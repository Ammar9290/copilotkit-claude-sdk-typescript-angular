// The Adopt from A2UI page's "Before" snippets (Angular tab), verbatim. Not mounted: they are the old
// a2ui renderer setup the page migrates away from ("Before"); the demo runs the "After" code.

// Before and after: provider, Before
provideCopilotKit({ runtimeUrl: "/api/copilotkit", a2ui: { catalog: myCatalog } }),

// Convert a custom catalog, Before
import { createAngularCatalog, DynamicStringSchema } from "@copilotkit/angular/a2ui";

const definitions = {
  Airport: {
    props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }),
  },
  Arrow: { props: z.object({}) },
};
const renderers = { Airport, Arrow };
export const myCatalog = createAngularCatalog(definitions, renderers, {
  catalogId: "acme/flights",
  includeBasicCatalog: true,
});
