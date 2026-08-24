import React from "react";
import { ListGroup } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function ListgroupPage() {
  const item = {
    id: "listgroup",
    name: "ListGroup",
    description: "Stack of selectable interactive rows with secondary descriptions.",
    props: [
      { name: "items", type: "ListGroupItem[]", default: "[]", description: "Items list with id, label, and description" },
      { name: "activeId", type: "string", default: "—", description: "Selected item ID" },
      { name: "onSelect", type: "(id: string) => void", default: "—", description: "Triggered on row selection click" },
    ],
    code: "import React, { useState } from \"react\";\nimport { ListGroup } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [selectedId, setSelectedId] = useState(\"pg\");\n\n  const items = [\n    { id: \"pg\", label: \"PostgreSQL Database\", description: \"Primary relational storage\" },\n    { id: \"redis\", label: \"Redis Cache Cluster\", description: \"In-memory telemetry caching\" },\n    { id: \"es\", label: \"ElasticSearch\", description: \"Full-text indexing service\" }\n  ];\n\n  return (\n    <ListGroup\n      items={items}\n      activeId={selectedId}\n      onSelect={setSelectedId}\n    />\n  );\n}",
    renderDemo: (state, setState) => (
      <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white p-4 border border-slate-100 rounded-xl">
            <p className="text-xs font-semibold text-slate-500 mb-3">Simple List (Label only)</p>
            <ListGroup
              items={[
                { id: "op1", label: "Option One" },
                { id: "op2", label: "Option Two" },
                { id: "op3", label: "Option Three" },
              ]}
              activeId={state.listSimpleSelection || "op1"}
              onSelect={(id) => setState({ listSimpleSelection: id })}
            />
          </div>

          <div className="bg-white p-4 border border-slate-100 rounded-xl">
            <p className="text-xs font-semibold text-slate-500 mb-3">Detailed Selectable List (Label + Description)</p>
            <ListGroup
              items={[
                { id: "db1", label: "PostgreSQL Database", description: "Primary relational database hosting profiles and accounts." },
                { id: "db2", label: "Redis Cluster Cache", description: "In-memory key-value cache layer to speed up telemetry queries." },
                { id: "db3", label: "ElasticSearch Indexes", description: "Full-text index server for documentation site searches." },
              ]}
              activeId={state.listGroupSelection || "db1"}
              onSelect={(id) => setState({ listGroupSelection: id })}
            />
          </div>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Active detailed choice: <strong className="text-slate-900">{state.listGroupSelection || "db1"}</strong> | Simple Choice: <strong className="text-slate-900">{state.listSimpleSelection || "op1"}</strong>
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
