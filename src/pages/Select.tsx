import React from "react";
import { Select } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SelectPage() {
  const item = {
    id: "select",
    name: "Select",
    description: "Dropdown field to choose options from list definitions.",
    props: [
      { name: "options", type: "{ id: string; label: string }[]", default: "[]", description: "List options" },
      { name: "defaultOptionId", type: "string", default: "—", description: "Initially selected item ID" },
      { name: "onChange", type: "(option: SelectOption) => void", default: "—", description: "Change callback" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Select } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [choice, setChoice] = useState(\"pro\");\n\n  const options = [\n    { id: \"starter\", label: \"Starter Plan\" },\n    { id: \"pro\", label: \"Pro Developer\" },\n    { id: \"enterprise\", label: \"Enterprise Scale\" }\n  ];\n\n  return (\n    <Select\n      options={options}\n      defaultOptionId={choice}\n      onOptionSelect={setChoice}\n    />\n  );\n}",
    renderDemo: (state, setState) => (
      <div className="space-y-6 max-w-md">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Dropdown with Default Selection</p>
          <Select
            options={[
              { id: "tier-1", label: "Starter (Free Tier)" },
              { id: "tier-2", label: "Pro Account ($19/mo)" },
              { id: "tier-3", label: "Enterprise (Custom Uptime)" },
            ]}
            defaultOptionId="tier-2"
            onOptionSelect={(opt) => setState({ selectDemo1: opt })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Dropdown with Database Options</p>
          <Select
            options={[
              { id: "us", label: "AWS North Virginia (us-east-1)" },
              { id: "eu", label: "AWS Frankfurt (eu-central-1)" },
              { id: "ap", label: "AWS Singapore (ap-southeast-1)" },
            ]}
            defaultOptionId="us"
            onOptionSelect={(opt) => setState({ selectDemo2: opt })}
          />
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Workspace Tier: <strong className="text-slate-900">{state.selectDemo1 || "Pro Account ($19/mo)"}</strong> | Region: <strong className="text-slate-900">{state.selectDemo2 || "AWS North Virginia (us-east-1)"}</strong>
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
