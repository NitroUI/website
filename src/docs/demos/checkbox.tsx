import { useState } from "react";
import { Checkbox } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

function CheckboxDemo() {
  const [checked, setChecked] = useState(true);
  const [items, setItems] = useState([true, false, true]);
  const all = items.every(Boolean);
  const some = items.some(Boolean) && !all;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Color variants</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["primary", "success", "info", "warning", "danger"] as const).map((v) => (
            <Checkbox key={v} label={v} variant={v} checked={checked} onChange={setChecked} />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Sizes</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <Checkbox label="Small" size="sm" checked={checked} onChange={setChecked} />
          <Checkbox label="Medium" size="md" checked={checked} onChange={setChecked} />
          <Checkbox label="Large" size="lg" checked={checked} onChange={setChecked} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Indeterminate parent</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <Checkbox
            label="Select all"
            checked={all}
            indeterminate={some}
            onChange={(v) => setItems(items.map(() => v))}
          />
          {items.map((v, i) => (
            <Checkbox
              key={i}
              label={`Item ${i + 1}`}
              checked={v}
              onChange={(n) => setItems(items.map((x, j) => (j === i ? n : x)))}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">With description and disabled</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <Checkbox label="Email updates" description="Weekly product news." checked={checked} onChange={setChecked} />
          <Checkbox label="Disabled" disabled checked />
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <CheckboxDemo />;

  return <DemoSandbox render={renderDemo} />;
}
