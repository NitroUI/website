import React, { useState } from "react";
import { TagInput } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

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

export default function TagInputPage() {
  const item = {
    name: "TagInput",
    description: "Free-form tag entry with separators, max tags, duplicates control and error state.",
    props: [
      { name: "value", type: "TagInputTag[]", default: "\u2014", description: "Controlled tags { id, label }" },
      { name: "onChange", type: "(tags: TagInputTag[]) => void", default: "\u2014", description: "Change callback" },
      { name: "placeholder", type: "string", default: "'Add tag\u2026'", description: "Input placeholder" },
      { name: "label", type: "string", default: "\u2014", description: "Field label" },
      { name: "description", type: "string", default: "\u2014", description: "Helper text" },
      { name: "maxTags", type: "number", default: "\u2014", description: "Maximum number of tags" },
      { name: "allowDuplicates", type: "boolean", default: "false", description: "Allow repeated labels" },
      { name: "separator", type: "string | string[]", default: "[',', 'Enter']", description: "Keys that commit a tag" },
      { name: "error", type: "boolean", default: "false", description: "Error styling" },
      { name: "errorMessage", type: "string", default: "\u2014", description: "Error text" },
      { name: "disabled", type: "boolean", default: "false", description: "Disable input" },
    ],
    code: "import { useState } from \"react\";\nimport { TagInput } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [tags, setTags] = useState([\n    { id: \"1\", label: \"react\" },\n    { id: \"2\", label: \"tailwind\" },\n  ]);\n\n  return <TagInput label=\"Topics\" value={tags} onChange={setTags} maxTags={5} />;\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <TagInputDemo />}
    />
  );
}
