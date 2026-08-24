import React from "react";
import { Button, Panel } from "@nitrobrain/ui";
import { Settings } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function PanelPage() {
  const item = {
    id: "panel",
    name: "Panel",
    description: "A card-like surface with standard title, description, and slot formatting.",
    props: [
      { name: "title", type: "string", default: "—", description: "Main title of the panel" },
      { name: "description", type: "string", default: "—", description: "Subtitle descriptor" },
      { name: "children", type: "React.ReactNode", default: "—", description: "Child components inside panel" },
      { name: "className", type: "string", default: "''", description: "Additional classes" },
    ],
    code: "import { Panel } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <Panel\n      title=\"System Telemetry\"\n      description=\"Live resource metrics and workload distribution.\"\n    >\n      <p className=\"text-sm text-slate-600\">\n        Panels format child elements with unified borders and typography.\n      </p>\n    </Panel>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Panel with title and description (Default)</p>
          <Panel title="System Statistics" description="Real-time telemetry and resource usage.">
            <p className="text-sm text-slate-600">The content body handles arbitrary child nodes including tables, forms, or descriptions.</p>
          </Panel>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Panel with title only</p>
          <Panel title="Workspace Settings">
            <div className="flex gap-2">
              <Button size="sm">Save Configuration</Button>
              <Button size="sm" variant="secondary" appearance="outlined">Reset</Button>
            </div>
          </Panel>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Panel without headers (Children only)</p>
          <Panel>
            <p className="text-sm text-slate-700 font-medium">A quiet panel holding simple text content without margins or borders.</p>
          </Panel>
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
