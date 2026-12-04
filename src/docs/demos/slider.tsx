import { useState } from "react";
import { Slider } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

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

export default function Demo() {
  const renderDemo = () => <SliderDemo />;

  return <DemoSandbox render={renderDemo} />;
}
