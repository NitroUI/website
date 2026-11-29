import React, { useState } from "react";
import { Slider } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

function SliderDemo() {
  const [volume, setVolume] = useState<number | [number, number]>(40);
  const [range, setRange] = useState<number | [number, number]>([20, 80]);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Single value</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Slider label="Volume" value={volume} onChange={setVolume} formatValue={(v) => `${v}%`} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Range with marks</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Slider label="Price" value={range} onChange={setRange} step={10} marks variant="info" formatValue={(v) => `$${v}`} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Variants and sizes</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Slider label="Success sm" defaultValue={30} variant="success" size="sm" />
          <Slider label="Warning md" defaultValue={55} variant="warning" />
          <Slider label="Danger lg" defaultValue={80} variant="danger" size="lg" />
          <Slider label="Disabled" defaultValue={50} disabled />
        </div>
      </div>
    </div>
  );
}

export default function SliderPage() {
  const item = {
    name: "Slider",
    description: "Single value or range slider with marks, value formatting and color variants.",
    props: [
      { name: "value", type: "number | [number, number]", default: "\u2014", description: "Controlled value or range" },
      { name: "defaultValue", type: "number | [number, number]", default: "0", description: "Uncontrolled initial value" },
      { name: "onChange", type: "(value) => void", default: "\u2014", description: "Change callback" },
      { name: "min", type: "number", default: "0", description: "Minimum" },
      { name: "max", type: "number", default: "100", description: "Maximum" },
      { name: "step", type: "number", default: "1", description: "Step increment" },
      { name: "variant", type: "'default' | 'success' | 'info' | 'warning' | 'danger'", default: "'default'", description: "Track color" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Track thickness" },
      { name: "label", type: "string", default: "\u2014", description: "Label text" },
      { name: "showValue", type: "boolean", default: "true", description: "Display current value" },
      { name: "formatValue", type: "(value: number) => string", default: "String", description: "Value formatter" },
      { name: "marks", type: "boolean | { value: number; label?: string }[]", default: "false", description: "Tick marks" },
      { name: "disabled", type: "boolean", default: "false", description: "Disable interaction" },
    ],
    code: "import { useState } from \"react\";\nimport { Slider } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [volume, setVolume] = useState(40);\n\n  return (\n    <Slider\n      label=\"Volume\"\n      value={volume}\n      onChange={(v) => setVolume(v as number)}\n      formatValue={(v) => `${v}%`}\n    />\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <SliderDemo />}
    />
  );
}
