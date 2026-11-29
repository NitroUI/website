import React, { useState } from "react";
import { Combobox } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

const options = [
  { value: "react", label: "React", description: "UI library", group: "Frameworks" },
  { value: "vue", label: "Vue", description: "Progressive framework", group: "Frameworks" },
  { value: "svelte", label: "Svelte", group: "Frameworks", disabled: true },
  { value: "vite", label: "Vite", description: "Dev server", group: "Tooling" },
  { value: "tailwind", label: "Tailwind", group: "Tooling" },
];

function ComboboxDemo() {
  const [value, setValue] = useState<string | null>("react");
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Grouped and clearable</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <div className="max-w-sm">
            <Combobox
              label="Stack"
              options={options}
              value={value}
              onChange={setValue}
              clearable
              searchPlaceholder="Search…"
              emptyMessage="Nothing found"
            />
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Error and disabled</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <div className="max-w-sm space-y-4">
            <Combobox label="Required" options={options} placeholder="Pick one" error errorMessage="Selection required." />
            <Combobox label="Disabled" options={options} value="vite" disabled />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ComboboxPage() {
  const item = {
    name: "Combobox",
    description: "Searchable select with grouped options, descriptions, clear button and empty state.",
    props: [
      { name: "options", type: "ComboboxOption[]", default: "\u2014", description: "{ value, label, description?, disabled?, group? }" },
      { name: "value", type: "string | null", default: "\u2014", description: "Selected value" },
      { name: "onChange", type: "(value: string | null) => void", default: "\u2014", description: "Change callback" },
      { name: "placeholder", type: "string", default: "\u2014", description: "Trigger placeholder" },
      { name: "searchPlaceholder", type: "string", default: "\u2014", description: "Search field placeholder" },
      { name: "label", type: "string", default: "\u2014", description: "Field label" },
      { name: "clearable", type: "boolean", default: "\u2014", description: "Show clear button" },
      { name: "emptyMessage", type: "string", default: "\u2014", description: "No-results text" },
      { name: "error", type: "boolean", default: "false", description: "Error styling" },
      { name: "errorMessage", type: "string", default: "\u2014", description: "Error text" },
      { name: "disabled", type: "boolean", default: "false", description: "Disable input" },
    ],
    code: "import { useState } from \"react\";\nimport { Combobox } from \"@nitrobrain/ui\";\n\nconst options = [\n  { value: \"react\", label: \"React\", group: \"Frameworks\" },\n  { value: \"vue\", label: \"Vue\", group: \"Frameworks\" },\n  { value: \"vite\", label: \"Vite\", group: \"Tooling\" },\n];\n\nexport default function Example() {\n  const [value, setValue] = useState<string | null>(\"react\");\n\n  return <Combobox label=\"Stack\" options={options} value={value} onChange={setValue} clearable />;\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <ComboboxDemo />}
    />
  );
}
