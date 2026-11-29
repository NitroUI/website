import React from "react";
import { Switch } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SwitchPage() {
  const item = {
    id: "switch",
    name: "Switch",
    description: "Toggle control for feature parameters, settings, or binary choices.",
    props: [
      { name: "checked", type: "boolean", default: "—", description: "Active state true/false" },
      { name: "onChange", type: "(checked: boolean) => void", default: "—", description: "Toggle callback" },
      { name: "label", type: "string", default: "—", description: "Description label text" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Toggle knob size" },
      { name: "variant", type: "Variant", default: "'primary'", description: "Knob highlight theme" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Switch } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [enabled, setEnabled] = useState(true);\n\n  return (\n    <Switch\n      label=\"Enable Push Notifications\"\n      checked={enabled}\n      onChange={setEnabled}\n      variant=\"primary\"\n    />\n  );\n}",
    renderDemo: (state, setState) => {
      const active = state.switchVal ?? true;
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">All Color Variants (When Checked)</p>
            <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
              <Switch label="Primary" variant="primary" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Secondary" variant="secondary" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Success" variant="success" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Warning" variant="warning" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Danger" variant="danger" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Help" variant="help" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Info" variant="info" checked={active} onChange={(v) => setState({ switchVal: v })} />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Size Variations</p>
            <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
              <Switch label="Small Size (sm)" size="sm" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Medium Size (md)" size="md" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Large Size (lg)" size="lg" checked={active} onChange={(v) => setState({ switchVal: v })} />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Disabled Switch State</p>
            <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
              <Switch label="Disabled (Off)" disabled checked={false} onChange={() => {}} />
              <Switch label="Disabled (On)" disabled checked={true} onChange={() => {}} />
            </div>
          </div>
        </div>
      );
    },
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
