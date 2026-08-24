import React from "react";
import { NumberTicker, Footer } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function NumbertickerPage() {
  const item = {
    id: "numberticker",
    name: "NumberTicker",
    description: "Premium ticker animation that counts up to display totals, KPIs, or metrics with custom suffixes.",
    props: [
      { name: "value", type: "number", default: "0", description: "Goal value target" },
      { name: "label", type: "string", default: "—", description: "Footer parameter label" },
      { name: "prefix", type: "string", default: "''", description: "Prefix character text" },
      { name: "suffix", type: "string", default: "''", description: "Suffix character text" },
    ],
    code: "import { NumberTicker } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"grid gap-4 md:grid-cols-3\">\n      <NumberTicker value={18240} label=\"UI Calls\" prefix=\"+\" />\n      <NumberTicker value={96} label=\"Success Rate\" suffix=\"%\" />\n      <NumberTicker value={39} label=\"Components\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Metrics Ticker Variations</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <NumberTicker value={18450} label="API Call Registry" prefix="+" />
            <NumberTicker value={99.9} label="Service Uptime Uptime" suffix="%" />
            <NumberTicker value={48} label="Cluster Node Count" />
          </div>
        </div>
      </div>
    ),
  };
  
  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={item.renderDemo}
    />
  );
}
