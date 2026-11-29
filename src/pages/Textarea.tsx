import React, { useState } from "react";
import { Textarea } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

function TextareaDemo() {
  const [bio, setBio] = useState("Building calm interfaces with NitroUI.");
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Default with counter</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Textarea
            label="Bio"
            description="Tell us about yourself."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            showCount
            maxLength={200}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Filled, no resize</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Textarea label="Notes" variant="filled" resize="none" placeholder="Write a note…" />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Error state</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Textarea label="Message" error errorMessage="Message is required." />
        </div>
      </div>
    </div>
  );
}

export default function TextareaPage() {
  const item = {
    name: "Textarea",
    description: "Multi-line text field with label, character count, resize control and error state.",
    props: [
      { name: "label", type: "string", default: "\u2014", description: "Field label" },
      { name: "description", type: "string", default: "\u2014", description: "Helper text" },
      { name: "error", type: "boolean", default: "false", description: "Error styling" },
      { name: "errorMessage", type: "string", default: "\u2014", description: "Error text" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Padding and font size" },
      { name: "variant", type: "'default' | 'filled'", default: "'default'", description: "Surface style" },
      { name: "resize", type: "'none' | 'vertical' | 'horizontal' | 'both'", default: "'vertical'", description: "Resize handle" },
      { name: "showCount", type: "boolean", default: "false", description: "Show character counter" },
      { name: "maxLength", type: "number", default: "\u2014", description: "Max characters" },
    ],
    code: "import { useState } from \"react\";\nimport { Textarea } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [bio, setBio] = useState(\"\");\n\n  return (\n    <Textarea\n      label=\"Bio\"\n      description=\"Tell us about yourself.\"\n      value={bio}\n      onChange={(e) => setBio(e.target.value)}\n      showCount\n      maxLength={200}\n    />\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <TextareaDemo />}
    />
  );
}
