import React from "react";
import {
  Badge,
  Button,
  Input,
  Modal,
  SimpleTable
} from "@nitrobrain/ui";
import { User } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SimpletablePage() {
  const item = {
    id: "simpletable",
    name: "SimpleTable",
    description: "Tabular display layout for structured data rows.",
    props: [
      { name: "columns", type: "Column[]", default: "[]", description: "Column definitions with key and header" },
      { name: "rows", type: "Row[]", default: "[]", description: "Data records" },
    ],
    code: "import { SimpleTable, Badge } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const columns = [\n    { key: \"metric\", header: \"Metric\" },\n    { key: \"value\", header: \"Value\" },\n    { key: \"status\", header: \"Status\" }\n  ];\n\n  const rows = [\n    { id: \"1\", metric: \"Build Time\", value: \"1.10s\", status: <Badge variant=\"success\">Fast</Badge> },\n    { id: \"2\", metric: \"Library Size\", value: \"138 kB\", status: <Badge variant=\"info\">Optimized</Badge> }\n  ];\n\n  return <SimpleTable columns={columns} rows={rows} />;\n}",
    renderDemo: () => {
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
            <p className="text-xs font-semibold text-slate-500 mb-2">Simple Text Data Table</p>
            <SimpleTable columns={simpleCols} rows={simpleRows} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Rich Cell Layout Table (with badges, icons, buttons)</p>
            <SimpleTable columns={cols} rows={rows} />
          </div>
        </div>
      );
    },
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
