import React, { useState } from "react";
import { DatePicker } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

type DateValue = Date | null | [Date | null, Date | null];

function DatePickerDemo() {
  const [date, setDate] = useState<DateValue>(new Date());
  const [range, setRange] = useState<DateValue>([null, null]);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Single date</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <div className="max-w-sm">
            <DatePicker label="Due date" value={date} onChange={setDate} clearable />
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Range with min date</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <div className="max-w-sm">
            <DatePicker label="Trip" mode="range" value={range} onChange={setRange} minDate={new Date()} placeholder="Select dates" />
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Error and disabled</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <div className="max-w-sm space-y-4">
            <DatePicker label="Start" error errorMessage="Pick a start date." />
            <DatePicker label="Locked" value={new Date()} disabled />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DatePickerPage() {
  const item = {
    name: "DatePicker",
    description: "Calendar date input supporting single dates, ranges, min/max limits and clearing.",
    props: [
      { name: "value", type: "Date | null | [Date | null, Date | null]", default: "\u2014", description: "Selected date or range" },
      { name: "onChange", type: "(value) => void", default: "\u2014", description: "Change callback" },
      { name: "mode", type: "'single' | 'range'", default: "'single'", description: "Selection mode" },
      { name: "label", type: "string", default: "\u2014", description: "Field label" },
      { name: "placeholder", type: "string", default: "\u2014", description: "Empty placeholder" },
      { name: "minDate", type: "Date", default: "\u2014", description: "Earliest selectable date" },
      { name: "maxDate", type: "Date", default: "\u2014", description: "Latest selectable date" },
      { name: "clearable", type: "boolean", default: "\u2014", description: "Show clear button" },
      { name: "error", type: "boolean", default: "false", description: "Error styling" },
      { name: "errorMessage", type: "string", default: "\u2014", description: "Error text" },
      { name: "disabled", type: "boolean", default: "false", description: "Disable input" },
    ],
    code: "import { useState } from \"react\";\nimport { DatePicker } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [date, setDate] = useState<Date | null>(new Date());\n\n  return (\n    <DatePicker\n      label=\"Due date\"\n      value={date}\n      onChange={(v) => setDate(v as Date | null)}\n      clearable\n    />\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <DatePickerDemo />}
    />
  );
}
