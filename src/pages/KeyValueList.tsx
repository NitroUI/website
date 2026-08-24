import React from "react";
import {
  Badge,
  Button,
  KeyValueList,
  StatusDot
} from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function KeyvaluelistPage() {
  const item = {
    id: "keyvaluelist",
    name: "KeyValueList",
    description: "Compact pair rows for detail panels, summaries, or specs display.",
    props: [
      { name: "items", type: "{ key: string; value: React.ReactNode }[]", default: "[]", description: "Array of key-value definitions" },
    ],
    code: "import { KeyValueList, StatusDot, Badge } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const items = [\n    { key: \"API Endpoint\", value: \"https://api.nitrobrain.dev/v1\" },\n    { key: \"Status\", value: <StatusDot variant=\"online\" label=\"Operational\" /> },\n    { key: \"Version\", value: <Badge variant=\"primary\">v1.0.0</Badge> }\n  ];\n\n  return <KeyValueList items={items} />;\n}",
    renderDemo: () => (
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-4 border border-slate-100 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-2">Simple Specs List</p>
          <KeyValueList
            items={[
              { key: "API Endpoint", value: "https://api.nitrohq.co/v1" },
              { key: "Request Method", value: "POST" },
              { key: "Timeout Limit", value: "5000ms" },
              { key: "Headers", value: "application/json" },
            ]}
          />
        </div>

        <div className="bg-white p-4 border border-slate-100 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-2">Rich Values List (nodes/badges)</p>
          <KeyValueList
            items={[
              { key: "Deployment Status", value: <StatusDot variant="online" label="Production Live" /> },
              { key: "Engine Engine", value: <Badge variant="primary">V8 compiler</Badge> },
              { key: "Auth Token", value: <span className="font-mono text-xs text-slate-500">nui_live_841...</span> },
              { key: "Action Handler", value: <Button size="sm" variant="success">Sync Database</Button> },
            ]}
          />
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
