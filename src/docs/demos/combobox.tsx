import { useState } from "react";
import { Combobox } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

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

export default function Demo() {
  const renderDemo = () => <ComboboxDemo />;

  return <DemoSandbox render={renderDemo} />;
}
