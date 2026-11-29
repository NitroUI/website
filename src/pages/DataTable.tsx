import React from "react";
import { DataTable, Badge } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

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

export default function DataTablePage() {
  const item = {
    name: "DataTable",
    description: "Feature-rich table with sorting, search, selection, pagination and custom cell rendering.",
    props: [
      { name: "columns", type: "DataTableColumnDef<T>[]", default: "\u2014", description: "{ key, header, sortable?, width?, align?, render? }" },
      { name: "data", type: "T[]", default: "\u2014", description: "Row records" },
      { name: "rowKey", type: "keyof T", default: "\u2014", description: "Unique row key" },
      { name: "selectable", type: "boolean", default: "\u2014", description: "Row checkboxes" },
      { name: "onSelectionChange", type: "(rows: T[]) => void", default: "\u2014", description: "Selection callback" },
      { name: "searchable", type: "boolean", default: "\u2014", description: "Show search field" },
      { name: "searchKeys", type: "(keyof T)[]", default: "\u2014", description: "Columns searched" },
      { name: "pagination", type: "boolean", default: "\u2014", description: "Enable paging" },
      { name: "pageSize", type: "number", default: "10", description: "Rows per page" },
      { name: "pageSizeOptions", type: "number[]", default: "\u2014", description: "Page size choices" },
      { name: "striped", type: "boolean", default: "\u2014", description: "Zebra rows" },
      { name: "compact", type: "boolean", default: "\u2014", description: "Dense rows" },
      { name: "loading", type: "boolean", default: "\u2014", description: "Loading state" },
      { name: "emptyMessage", type: "string", default: "\u2014", description: "No-data text" },
    ],
    code: "import { DataTable } from \"@nitrobrain/ui\";\n\nconst data = [\n  { id: 1, name: \"Button\", status: \"Stable\", downloads: 1200 },\n  { id: 2, name: \"Modal\", status: \"Beta\", downloads: 640 },\n];\n\nexport default function Example() {\n  return (\n    <DataTable\n      rowKey=\"id\"\n      data={data}\n      columns={[\n        { key: \"name\", header: \"Component\", sortable: true },\n        { key: \"status\", header: \"Status\" },\n        { key: \"downloads\", header: \"Downloads\", sortable: true, align: \"right\" },\n      ]}\n      searchable\n      selectable\n      pagination\n      pageSize={5}\n    />\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <DataTableDemo />}
    />
  );
}
