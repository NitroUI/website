import { InfoCard } from "@nitrobrain/ui";
import { Terminal, Zap } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Default InfoCard</p>
          <InfoCard
            title="Telemetry Dashboard"
            description="Real-time telemetry and resource usage statistics across server nodes."
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Custom Badge and Icon</p>
          <InfoCard
            title="Developer Quickstart"
            description="Get up and running with NitroUI in less than 5 minutes using modern bundlers."
            badgeLabel="API Quickstart"
            badgeIcon={<Zap className="h-3.5 w-3.5 text-info" />}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">CLI / Terminal Context</p>
          <InfoCard
            title="Command Line Interface"
            description="Manage design tokens and automate component imports with the Nitro CLI."
            badgeLabel="CLI Tools"
            badgeIcon={<Terminal className="h-3.5 w-3.5 text-success" />}
          />
        </div>
      </div>
    );

  return <DemoSandbox render={renderDemo} />;
}
