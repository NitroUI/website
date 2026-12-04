import { useState } from "react";
import { DatePicker } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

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

export default function Demo() {
  const renderDemo = () => <DatePickerDemo />;

  return <DemoSandbox render={renderDemo} />;
}
