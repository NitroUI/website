import { ListGroup } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => (
      <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-surface p-4 border border-line rounded-xl">
            <p className="text-xs font-semibold text-fg-muted mb-3">Simple List (Label only)</p>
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

          <div className="bg-surface p-4 border border-line rounded-xl">
            <p className="text-xs font-semibold text-fg-muted mb-3">Detailed Selectable List (Label + Description)</p>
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

        <div className="text-xs text-fg-muted font-medium">
          Active detailed choice: <strong className="text-fg">{state.listGroupSelection || "db1"}</strong> | Simple Choice: <strong className="text-fg">{state.listSimpleSelection || "op1"}</strong>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
