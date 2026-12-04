import { StatusDot } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="grid gap-6 md:grid-cols-2 bg-surface p-6 border rounded-xl border-line">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-fg-muted">Connection States (with Labels)</p>
          <StatusDot variant="online" label="Online: Ready to handle telemetries" />
          <StatusDot variant="busy" label="Busy: Server write capacity at peak" />
          <StatusDot variant="away" label="Away: Idle connection status" />
          <StatusDot variant="offline" label="Offline: Client connection dropped" />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-fg-muted">Standalone State Indicators (Labels omitted)</p>
          <div className="flex gap-4 items-center">
            <StatusDot variant="online" />
            <StatusDot variant="busy" />
            <StatusDot variant="away" />
            <StatusDot variant="offline" />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
