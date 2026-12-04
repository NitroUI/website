import React from "react";
import { Badge, Button, SimpleTable } from "@nitrobrain/ui";


import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => {
      interface RowData {
        id: string;
        component: React.ReactNode;
        status: React.ReactNode;
        type: React.ReactNode;
        action: React.ReactNode;
        [key: string]: React.ReactNode;
      }

      const cols: Array<{ key: keyof RowData; header: string }> = [
        { key: "component", header: "UI Component" },
        { key: "status", header: "Status" },
        { key: "type", header: "Type" },
        { key: "action", header: "Live Action" },
      ];
      const rows: RowData[] = [
        { id: "1", component: <strong>Button</strong>, status: <Badge variant="success">Completed</Badge>, type: <span className="font-mono text-xs">Control</span>, action: <Button size="sm">Interact</Button> },
        { id: "2", component: <strong>Modal</strong>, status: <Badge variant="info">In Review</Badge>, type: <span className="font-mono text-xs">Overlay</span>, action: <Button size="sm" variant="secondary" appearance="outlined">Logs</Button> },
        { id: "3", component: <strong>Input</strong>, status: <Badge variant="warning">Refactoring</Badge>, type: <span className="font-mono text-xs">Form Element</span>, action: <Button size="sm" variant="danger">Rebuild</Button> },
      ];

      interface SimpleRowData {
        id: string;
        metric: React.ReactNode;
        value: React.ReactNode;
        [key: string]: React.ReactNode;
      }

      const simpleCols: Array<{ key: keyof SimpleRowData; header: string }> = [
        { key: "metric", header: "Telemetry Metric" },
        { key: "value", header: "Value" },
      ];
      const simpleRows: SimpleRowData[] = [
        { id: "m1", metric: "Build Time", value: "1.10s" },
        { id: "m2", metric: "Library Size", value: "132.18 kB" },
        { id: "m3", metric: "Bundle Type", value: "CJS / ESM" },
      ];

      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Simple Text Data Table</p>
            <SimpleTable columns={simpleCols} rows={simpleRows} />
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Rich Cell Layout Table (with badges, icons, buttons)</p>
            <SimpleTable columns={cols} rows={rows} />
          </div>
        </div>
      );
    };
  
  return <DemoSandbox render={renderDemo} />;
}
