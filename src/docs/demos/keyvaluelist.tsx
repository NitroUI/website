import { Badge, Button, KeyValueList, StatusDot } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-surface p-4 border border-line rounded-xl">
          <p className="text-xs font-semibold text-fg-muted mb-2">Simple Specs List</p>
          <KeyValueList
            items={[
              { key: "API Endpoint", value: "https://api.nitrohq.co/v1" },
              { key: "Request Method", value: "POST" },
              { key: "Timeout Limit", value: "5000ms" },
              { key: "Headers", value: "application/json" },
            ]}
          />
        </div>

        <div className="bg-surface p-4 border border-line rounded-xl">
          <p className="text-xs font-semibold text-fg-muted mb-2">Rich Values List (nodes/badges)</p>
          <KeyValueList
            items={[
              { key: "Deployment Status", value: <StatusDot variant="online" label="Production Live" /> },
              { key: "Engine Engine", value: <Badge variant="primary">V8 compiler</Badge> },
              { key: "Auth Token", value: <span className="font-mono text-xs text-fg-muted">nui_live_841...</span> },
              { key: "Action Handler", value: <Button size="sm" variant="success">Sync Database</Button> },
            ]}
          />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
