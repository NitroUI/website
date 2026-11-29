import React from "react";
import { Avatar, Divider } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function AvatarPage() {
  const item = {
    id: "avatar",
    name: "Avatar",
    description: "Circle, rounded, or square profile image fallback placeholder showing member initials.",
    props: [
      { name: "src", type: "string", default: "—", description: "Avatar image url" },
      { name: "name", type: "string", default: "—", description: "Display initials calculation fallback" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Display size scale selection" },
      { name: "shape", type: "'circle' | 'rounded' | 'square'", default: "'circle'", description: "Border radius representation styles" },
    ],
    code: "import { Avatar } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"flex items-center gap-3\">\n      <Avatar name=\"Ada Lovelace\" size=\"lg\" />\n      <Avatar name=\"Grace Hopper\" shape=\"rounded\" />\n      <Avatar name=\"Alan Turing\" shape=\"square\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6 bg-surface p-6 border rounded-xl border-line">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-fg-muted">Avatar Shapes (Circle, Rounded, Square)</p>
            <div className="flex gap-4 items-center">
              <Avatar name="Grace Hopper" shape="circle" />
              <Avatar name="Grace Hopper" shape="rounded" />
              <Avatar name="Grace Hopper" shape="square" />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-fg-muted">Avatar Sizes (Small, Medium, Large)</p>
            <div className="flex gap-4 items-center">
              <Avatar name="Alan Turing" size="sm" />
              <Avatar name="Alan Turing" size="md" />
              <Avatar name="Alan Turing" size="lg" />
            </div>
          </div>
        </div>

        <Divider label="With Image Sources" />

        <div className="flex gap-4 items-center">
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="sm" />
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="md" />
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="lg" />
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
