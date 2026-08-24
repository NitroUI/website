import React from "react";
import { SegmentedControl } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SegmentedcontrolPage() {
  const item = {
    id: "segmentedcontrol",
    name: "SegmentedControl",
    description: "Pill-style layout row with single-option selection to switch data segments.",
    props: [
      { name: "items", type: "{ id: string; label: string }[]", default: "[]", description: "Interactive segments" },
      { name: "value", type: "string", default: "—", description: "Active segment ID" },
      { name: "onChange", type: "(id: string) => void", default: "—", description: "Change callback" },
    ],
    code: "import React, { useState } from \"react\";\nimport { SegmentedControl } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [segment, setSegment] = useState(\"week\");\n\n  const items = [\n    { id: \"day\", label: \"Day\" },\n    { id: \"week\", label: \"Week\" },\n    { id: \"month\", label: \"Month\" }\n  ];\n\n  return (\n    <SegmentedControl\n      items={items}\n      value={segment}\n      onChange={setSegment}\n    />\n  );\n}",
    renderDemo: (state, setState) => (
      <div className="space-y-6 max-w-md">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">2-Option Toggle Layout</p>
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
          <p className="text-xs font-semibold text-slate-500 mb-2">3-Option Metric Layout</p>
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
          <p className="text-xs font-semibold text-slate-500 mb-2">4-Option Status Filter Layout</p>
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
