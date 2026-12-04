import { Banner, Button } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Info Banner</p>
          <Banner variant="info" title="Important Maintenance Schedule" description="Database engines will undergo minor security audits tonight at 12:00 UTC." action={<Button size="sm">Dismiss</Button>} />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Success Banner</p>
          <Banner variant="success" title="Telemetry Engine Upgraded" description="Response times optimized down by 48% globally." action={<Button size="sm" variant="success">Learn More</Button>} />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Warning Banner</p>
          <Banner variant="warning" title="SSL Certificate Expiry Alert" description="Production keys will expire in 3 days. Renew your certificates immediately." action={<Button size="sm" variant="warning">Renew Now</Button>} />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Danger Banner</p>
          <Banner variant="danger" title="Service Outage Logged" description="Database container us-east-3 failed to ping. Failover cluster triggered." action={<Button size="sm" variant="danger">View Status</Button>} />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
