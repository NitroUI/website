import { useState } from "react";
import { Radio, RadioGroup } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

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

export default function Demo() {
  const renderDemo = () => <RadioDemo />;

  return <DemoSandbox render={renderDemo} />;
}
