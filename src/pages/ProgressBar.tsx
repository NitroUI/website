import React from "react";
import { ProgressBar } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function ProgressbarPage() {
  const item = {
    id: "progressbar",
    name: "ProgressBar",
    description: "Visual indicator showing task completion status or percentage ranges.",
    props: [
      { name: "value", type: "number", default: "0", description: "Completed percentage from 0 to 100" },
      { name: "variant", type: "Variant", default: "'primary'", description: "Color variant styling" },
    ],
    code: "import { ProgressBar } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"space-y-4\">\n      <ProgressBar value={40} variant=\"primary\" />\n      <ProgressBar value={80} variant=\"success\" />\n      <ProgressBar value={60} variant=\"warning\" />\n      <ProgressBar value={90} variant=\"danger\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="grid gap-6 md:grid-cols-2 bg-surface p-6 border rounded-xl border-line">
        <div className="space-y-4">
          <p className="text-xs font-semibold text-fg-muted">Color Variants (at 75%)</p>
          <div>
            <span className="text-xs text-fg-muted">Primary:</span>
            <ProgressBar value={75} variant="primary" />
          </div>
          <div>
            <span className="text-xs text-fg-muted">Success:</span>
            <ProgressBar value={75} variant="success" />
          </div>
          <div>
            <span className="text-xs text-fg-muted">Warning:</span>
            <ProgressBar value={75} variant="warning" />
          </div>
          <div>
            <span className="text-xs text-fg-muted">Danger:</span>
            <ProgressBar value={75} variant="danger" />
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-semibold text-fg-muted">Progress Increment Scales</p>
          <div>
            <span className="text-xs text-fg-muted">0% Initialized:</span>
            <ProgressBar value={0} />
          </div>
          <div>
            <span className="text-xs text-fg-muted">33% Loading:</span>
            <ProgressBar value={33} variant="primary" />
          </div>
          <div>
            <span className="text-xs text-fg-muted">66% Telemetry:</span>
            <ProgressBar value={66} variant="warning" />
          </div>
          <div>
            <span className="text-xs text-fg-muted">100% Complete:</span>
            <ProgressBar value={100} variant="success" />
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
