import React from "react";
import { Alert } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function AlertPage() {
  const item = {
    id: "alert",
    name: "Alert",
    description: "Bannered warnings, callouts, or feedback states to guide user workflow.",
    props: [
      { name: "variant", type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'", default: "'primary'", description: "Color indicator variant theme" },
      { name: "styleType", type: "'filled' | 'outlined'", default: "'filled'", description: "Visual color type layout" },
      { name: "title", type: "string", default: "—", description: "Section header bold text" },
      { name: "icon", type: "LucideIcon", default: "—", description: "Alternate header icon" },
    ],
    code: "import { Alert } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"space-y-4\">\n      <Alert variant=\"primary\" title=\"Primary Notice\">\n        System updates are pending configuration review.\n      </Alert>\n      <Alert variant=\"success\" styleType=\"outlined\" title=\"Success State\">\n        Process finished successfully.\n      </Alert>\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Filled Alerts (Solid Colors)</p>
          <div className="grid gap-4 md:grid-cols-2">
            <Alert variant="primary" title="Primary Status">System updates are pending configuration review.</Alert>
            <Alert variant="success" title="Backup Complete">Account logs saved to secondary secure vault.</Alert>
            <Alert variant="warning" title="Warning Threshold">Daily telemetry request threshold exceeds 85% limits.</Alert>
            <Alert variant="danger" title="Write Failure">Storage quota limits reached. Cannot update configurations.</Alert>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Outlined Alerts (Border Outline Style)</p>
          <div className="grid gap-4 md:grid-cols-2">
            <Alert variant="info" styleType="outlined" title="Information Update">Vite version 7 compile features active.</Alert>
            <Alert variant="success" styleType="outlined" title="Validation Checked">Credential certificates verified successfully.</Alert>
            <Alert variant="warning" styleType="outlined" title="High CPU Load">Server memory usage peaking at 92.4% capacity.</Alert>
            <Alert variant="danger" styleType="outlined" title="Disk Full Error">Docker disk directories are completely full.</Alert>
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
