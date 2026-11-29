import React from "react";
import { Badge } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function BadgePage() {
  const item = {
    id: "badge",
    name: "Badge",
    description: "Compact status labels display.",
    props: [
      { name: "variant", type: "'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'neutral'", description: "Accent colors" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'sm'", description: "Scale size padding" },
      { name: "rounded", type: "boolean", default: "true", description: "Fully rounded borders vs rounded-md" },
    ],
    code: "import { Badge } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"flex gap-2\">\n      <Badge variant=\"primary\">Primary</Badge>\n      <Badge variant=\"success\">Completed</Badge>\n      <Badge variant=\"warning\">In Progress</Badge>\n      <Badge variant=\"danger\">Error</Badge>\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6 bg-surface p-6 border rounded-xl border-line">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Color Variants</p>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Sizing Scale</p>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge size="sm">Small size</Badge>
            <Badge size="md">Medium size</Badge>
            <Badge size="lg">Large size</Badge>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Rounded Borders options</p>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge rounded={false} variant="primary">Square (rounded-md)</Badge>
            <Badge rounded variant="primary">Pill (rounded-full)</Badge>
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
