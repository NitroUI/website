import { NumberTicker } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Metrics Ticker Variations</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <NumberTicker value={18450} label="API Call Registry" prefix="+" />
            <NumberTicker value={99.9} label="Service Uptime Uptime" suffix="%" />
            <NumberTicker value={48} label="Cluster Node Count" />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
