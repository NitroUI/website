import { SegmentedControl } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => (
      <div className="space-y-6 max-w-md">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">2-Option Toggle Layout</p>
          <SegmentedControl
            items={[
              { id: "light", label: "Light Mode" },
              { id: "dark", label: "Dark Mode" },
            ]}
            value={state.segDemo1 || "light"}
            onChange={(id) => setState({ segDemo1: id })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">3-Option Metric Layout</p>
          <SegmentedControl
            items={[
              { id: "hourly", label: "Hourly" },
              { id: "daily", label: "Daily" },
              { id: "monthly", label: "Monthly" },
            ]}
            value={state.segDemo2 || "daily"}
            onChange={(id) => setState({ segDemo2: id })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">4-Option Status Filter Layout</p>
          <SegmentedControl
            items={[
              { id: "all", label: "All Items" },
              { id: "pending", label: "Pending" },
              { id: "active", label: "Active" },
              { id: "archived", label: "Archived" },
            ]}
            value={state.segDemo3 || "active"}
            onChange={(id) => setState({ segDemo3: id })}
          />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
