import React from "react";
import { Divider } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function DividerPage() {
  const item = {
    id: "divider",
    name: "Divider",
    description: "Visual separator line for grouping page components and content blocks.",
    props: [
      { name: "label", type: "string", default: "—", description: "Optional centered text badge" },
      { name: "className", type: "string", default: "''", description: "Style customizations" },
    ],
    code: "import { Divider } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"space-y-6\">\n      <Divider />\n      <Divider label=\"OR CONTINUE WITH\" />\n      <Divider label=\"✨ FEATURED SECTION ✨\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6 py-4">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Plain Divider Line</p>
          <div className="bg-white p-4 border border-slate-100 rounded-xl">
            <p className="text-sm text-slate-500 mb-4">Content block A</p>
            <Divider />
            <p className="text-sm text-slate-500 mt-4">Content block B</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Divider with Center Text Label</p>
          <div className="bg-white p-4 border border-slate-100 rounded-xl">
            <Divider label="OR CONNECT WITH" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Divider with Icon/Special Emoji Label</p>
          <div className="bg-white p-4 border border-slate-100 rounded-xl">
            <Divider label="✨ FEATURED SECTION ✨" />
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
