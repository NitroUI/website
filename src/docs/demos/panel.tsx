import { Button, Panel } from "@nitrobrain/ui";


import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Panel with title and description (Default)</p>
          <Panel title="System Statistics" description="Real-time telemetry and resource usage.">
            <p className="text-sm text-fg-muted">The content body handles arbitrary child nodes including tables, forms, or descriptions.</p>
          </Panel>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Panel with title only</p>
          <Panel title="Workspace Settings">
            <div className="flex gap-2">
              <Button size="sm">Save Configuration</Button>
              <Button size="sm" variant="secondary" appearance="outlined">Reset</Button>
            </div>
          </Panel>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Panel without headers (Children only)</p>
          <Panel>
            <p className="text-sm text-fg-soft font-medium">A quiet panel holding simple text content without margins or borders.</p>
          </Panel>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
