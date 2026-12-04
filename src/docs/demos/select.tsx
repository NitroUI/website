import { Select } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => (
      <div className="space-y-6 max-w-md">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Dropdown with Default Selection</p>
          <Select
            options={[
              { id: "tier-1", label: "Starter (Free Tier)" },
              { id: "tier-2", label: "Pro Account ($19/mo)" },
              { id: "tier-3", label: "Enterprise (Custom Uptime)" },
            ]}
            defaultOptionId="tier-2"
            onOptionSelect={(opt) => setState({ selectDemo1: opt })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Dropdown with Database Options</p>
          <Select
            options={[
              { id: "us", label: "AWS North Virginia (us-east-1)" },
              { id: "eu", label: "AWS Frankfurt (eu-central-1)" },
              { id: "ap", label: "AWS Singapore (ap-southeast-1)" },
            ]}
            defaultOptionId="us"
            onOptionSelect={(opt) => setState({ selectDemo2: opt })}
          />
        </div>

        <div className="text-xs text-fg-muted font-medium">
          Workspace Tier: <strong className="text-fg">{state.selectDemo1 || "Pro Account ($19/mo)"}</strong> | Region: <strong className="text-fg">{state.selectDemo2 || "AWS North Virginia (us-east-1)"}</strong>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
