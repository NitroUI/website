import React from "react";
import { StatusDot } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function StatusdotPage() {
  const item = {
    id: "statusdot",
    name: "StatusDot",
    description: "Color indicator pill for system parameters, connection status, or live availability stats.",
    props: [
      { name: "variant", type: "'online' | 'busy' | 'away' | 'offline'", default: "'offline'", description: "Activity state color" },
      { name: "label", type: "string", default: "—", description: "Accompanying explanation text" },
    ],
    code: "import { StatusDot } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"flex gap-4\">\n      <StatusDot variant=\"online\" label=\"Online\" />\n      <StatusDot variant=\"busy\" label=\"Busy\" />\n      <StatusDot variant=\"away\" label=\"Away\" />\n      <StatusDot variant=\"offline\" label=\"Offline\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="grid gap-6 md:grid-cols-2 bg-surface p-6 border rounded-xl border-line">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-fg-muted">Connection States (with Labels)</p>
          <StatusDot variant="online" label="Online: Ready to handle telemetries" />
          <StatusDot variant="busy" label="Busy: Server write capacity at peak" />
          <StatusDot variant="away" label="Away: Idle connection status" />
          <StatusDot variant="offline" label="Offline: Client connection dropped" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold text-fg-muted">Standalone State Indicators (Labels omitted)</p>
          <div className="flex gap-4 items-center">
            <StatusDot variant="online" />
            <StatusDot variant="busy" />
            <StatusDot variant="away" />
            <StatusDot variant="offline" />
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
