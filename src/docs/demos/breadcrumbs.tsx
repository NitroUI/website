import { Breadcrumbs } from "@nitrobrain/ui";
import { House } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
    <div className="space-y-6 bg-surface p-6 border border-line rounded-xl">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-2">Single Level Path</p>
        <Breadcrumbs items={[{ label: "Overview Console" }]} />
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-2">Multi-Level Navigation Path</p>
        <Breadcrumbs
          items={[
            { label: "Home", href: "#" },
            { label: "Systems", href: "#" },
            { label: "Database Management" },
          ]}
        />
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-2">Contained Route Bar</p>
        <Breadcrumbs
          variant="contained"
          items={[
            { label: "Workspace", href: "#", icon: House },
            { label: "Design", href: "#" },
            { label: "Tokens" },
          ]}
        />
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-2">Custom Separator</p>
        <Breadcrumbs
          separator={<span className="text-fg-faint">›</span>}
          items={[
            { label: "Dashboard", href: "#" },
            { label: "Users", href: "#" },
            { label: "Grace Hopper" },
          ]}
        />
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-2">Deep Nesting Path</p>
        <Breadcrumbs
          items={[
            { label: "Dashboard", href: "#" },
            { label: "Users Registry", href: "#" },
            { label: "Grace Hopper Profile", href: "#" },
            { label: "Access Security Credentials" },
          ]}
        />
      </div>
    </div>
  );

  return <DemoSandbox render={renderDemo} />;
}
