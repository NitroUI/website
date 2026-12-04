import { useState } from "react";
import { TagInput } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

function TagInputDemo() {
  const [tags, setTags] = useState([
    { id: "1", label: "react" },
    { id: "2", label: "tailwind" },
  ]);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Controlled, max 5 tags</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <TagInput label="Topics" description="Press Enter or comma to add." value={tags} onChange={setTags} maxTags={5} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Error and disabled</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <TagInput label="Required tags" error errorMessage="Add at least one tag." />
          <TagInput label="Disabled" disabled value={tags} />
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <TagInputDemo />;

  return <DemoSandbox render={renderDemo} />;
}
