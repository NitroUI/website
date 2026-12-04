import { Breadcrumbs } from "@nitrobrain/ui";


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
