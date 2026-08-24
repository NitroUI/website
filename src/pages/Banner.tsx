import React from "react";
import { Alert, Banner, Button } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function BannerPage() {
  const item = {
    id: "banner",
    name: "Banner",
    description: "Header notice banner displaying promotions, alerts, or system-wide messages.",
    props: [
      { name: "title", type: "string", default: "—", description: "Header caption" },
      { name: "description", type: "string", default: "—", description: "Detailed summary text" },
      { name: "variant", type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", description: "Banner variant style" },
      { name: "action", type: "React.ReactNode", default: "—", description: "Button or link trigger slot" },
    ],
    code: "import { Banner, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <Banner\n      variant=\"info\"\n      title=\"System Notice\"\n      description=\"A high-visibility notice or promotional callout.\"\n      action={<Button size=\"sm\">Learn More</Button>}\n    />\n  );\n}",
    renderDemo: () => (
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Info Banner</p>
          <Banner variant="info" title="Important Maintenance Schedule" description="Database engines will undergo minor security audits tonight at 12:00 UTC." action={<Button size="sm">Dismiss</Button>} />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Success Banner</p>
          <Banner variant="success" title="Telemetry Engine Upgraded" description="Response times optimized down by 48% globally." action={<Button size="sm" variant="success">Learn More</Button>} />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Warning Banner</p>
          <Banner variant="warning" title="SSL Certificate Expiry Alert" description="Production keys will expire in 3 days. Renew your certificates immediately." action={<Button size="sm" variant="warning">Renew Now</Button>} />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Danger Banner</p>
          <Banner variant="danger" title="Service Outage Logged" description="Database container us-east-3 failed to ping. Failover cluster triggered." action={<Button size="sm" variant="danger">View Status</Button>} />
        </div>
      </div>
    ),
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
