import React from "react";
import { Button, Chip } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function ChipPage() {
  const item = {
    id: "chip",
    name: "Chip",
    description: "Dynamic selection tag elements supporting removal actions.",
    props: [
      { name: "label", type: "string", default: "—", description: "Label tag name text" },
      { name: "onRemove", type: "() => void", default: "—", description: "Removal tag trigger callback" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Chip } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [tags, setTags] = useState([\"Design\", \"Motion\", \"Systems\"]);\n\n  const handleRemove = (tagToRemove) => {\n    setTags(tags.filter((t) => t !== tagToRemove));\n  };\n\n  return (\n    <div className=\"flex flex-wrap gap-2\">\n      {tags.map((tag) => (\n        <Chip key={tag} label={tag} onRemove={() => handleRemove(tag)} />\n      ))}\n    </div>\n  );\n}",
    renderDemo: (state, setState) => {
      const tags = state.chipTags ?? ["React", "TypeScript", "Tailwind", "CSS", "Vite", "NextJS"];
      return (
        <div className="space-y-4 bg-surface p-6 border rounded-xl border-line">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Simple Static Tags List (onRemove omitted)</p>
            <div className="flex flex-wrap gap-2">
              <Chip label="Client Build" />
              <Chip label="Peer Dependency" />
              <Chip label="Webpack" />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Interactive Removable Tags Sandbox</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag: string) => (
                <Chip key={tag} label={tag} onRemove={() => setState({ chipTags: tags.filter((t: string) => t !== tag) })} />
              ))}
            </div>
            {tags.length === 0 && (
              <Button size="sm" className="mt-4 animate-pulse" onClick={() => setState({ chipTags: ["React", "TypeScript", "Tailwind", "CSS", "Vite", "NextJS"] })}>Reset Tags Sandbox</Button>
            )}
          </div>
        </div>
      );
    },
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
