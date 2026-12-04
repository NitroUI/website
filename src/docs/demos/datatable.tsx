import { DataTable, Badge } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

type Row = { id: number; name: string; status: string; downloads: number };

const rows: Row[] = [
  "Button", "Modal", "Tabs", "Select", "Slider", "Toast",
  "Popover", "Combobox", "DatePicker", "Checkbox", "Radio", "Textarea",
].map((name, i) => ({
  id: i + 1,
  name,
  status: i % 3 === 0 ? "Beta" : "Stable",
  downloads: 1800 - i * 120,
}));

function DataTableDemo() {

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Search, sort, select, paginate</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <DataTable<Row>
            rowKey="id"
            data={rows}
            columns={[
              { key: "name", header: "Component", sortable: true },
              {
                key: "status",
                header: "Status",
                render: (v) => <Badge variant={v === "Beta" ? "warning" : "success"}>{String(v)}</Badge>,
              },
              { key: "downloads", header: "Downloads", sortable: true, align: "right" },
            ]}
            searchable
            searchKeys={["name", "status"]}
            selectable
            pagination
            pageSize={5}
            pageSizeOptions={[5, 10]}
            striped
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Compact and empty</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <DataTable<Row> rowKey="id" data={[]} columns={[{ key: "name", header: "Component" }]} compact emptyMessage="No components match." />
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <DataTableDemo />;

  return <DemoSandbox render={renderDemo} />;
}
