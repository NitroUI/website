import React, { useState } from "react";
import { Radio, RadioGroup } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

function RadioDemo() {
  const [plan, setPlan] = useState("pro");
  const [size, setSize] = useState("md");
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Vertical group with descriptions</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <RadioGroup name="plan" label="Plan" value={plan} onChange={setPlan}>
            <Radio value="starter" label="Starter" description="For individuals" />
            <Radio value="pro" label="Pro" description="For small teams" />
            <Radio value="enterprise" label="Enterprise" description="Contact sales" disabled />
          </RadioGroup>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Horizontal, success variant</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <RadioGroup name="size" orientation="horizontal" variant="success" value={size} onChange={setSize}>
            <Radio value="sm" label="Small" />
            <Radio value="md" label="Medium" />
            <Radio value="lg" label="Large" />
          </RadioGroup>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Sizes</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["sm", "md", "lg"] as const).map((s) => (
            <RadioGroup key={s} name={`size-${s}`} size={s} value="a" onChange={() => {}}>
              <Radio value="a" label={`Size ${s}`} />
            </RadioGroup>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RadioPage() {
  const item = {
    name: "Radio",
    description: "Single-choice selection with RadioGroup managing name, value, orientation and variants.",
    props: [
      { name: "name", type: "string", default: "\u2014", description: "RadioGroup: input name" },
      { name: "value", type: "string", default: "\u2014", description: "RadioGroup: selected value / Radio: option value" },
      { name: "onChange", type: "(value: string) => void", default: "\u2014", description: "RadioGroup: change callback" },
      { name: "orientation", type: "'vertical' | 'horizontal'", default: "'vertical'", description: "RadioGroup: layout direction" },
      { name: "label", type: "string", default: "\u2014", description: "Group or option label" },
      { name: "description", type: "string", default: "\u2014", description: "Radio: helper text" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Circle size" },
      { name: "variant", type: "'primary' | 'success' | 'info' | 'warning' | 'danger'", default: "'primary'", description: "Selected color" },
      { name: "disabled", type: "boolean", default: "false", description: "Disable group or option" },
    ],
    code: "import { useState } from \"react\";\nimport { Radio, RadioGroup } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [plan, setPlan] = useState(\"pro\");\n\n  return (\n    <RadioGroup name=\"plan\" label=\"Plan\" value={plan} onChange={setPlan}>\n      <Radio value=\"starter\" label=\"Starter\" description=\"For individuals\" />\n      <Radio value=\"pro\" label=\"Pro\" description=\"For small teams\" />\n      <Radio value=\"enterprise\" label=\"Enterprise\" disabled />\n    </RadioGroup>\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <RadioDemo />}
    />
  );
}
