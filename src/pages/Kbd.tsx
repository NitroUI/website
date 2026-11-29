import React from "react";
import { Kbd, KbdGroup } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

function KbdDemo() {

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Variants</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["outline", "subtle", "solid", "ghost"] as const).map((v) => (
            <Kbd key={v} variant={v} keys={["cmd", "k"]} />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Sizes</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["xs", "sm", "md", "lg"] as const).map((s) => (
            <Kbd key={s} size={s} keys="enter" />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Groups with separator</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <KbdGroup separator="+">
            <Kbd keys="cmd" />
            <Kbd keys="shift" />
            <Kbd>P</Kbd>
          </KbdGroup>
          <KbdGroup separator="then">
            <Kbd>G</Kbd>
            <Kbd>H</Kbd>
          </KbdGroup>
          <Kbd keys={["up", "down", "left", "right"]} />
        </div>
      </div>
    </div>
  );
}

export default function KbdPage() {
  const item = {
    name: "Kbd",
    description: "Keyboard key hints with named-key glyphs, groups, separators, variants and sizes.",
    props: [
      { name: "keys", type: "KbdKey | KbdKey[]", default: "\u2014", description: "Named keys (cmd, shift, enter\u2026) rendered as glyphs" },
      { name: "children", type: "ReactNode", default: "\u2014", description: "Custom key label" },
      { name: "variant", type: "'outline' | 'subtle' | 'solid' | 'ghost'", default: "\u2014", description: "Key style" },
      { name: "size", type: "'xs' | 'sm' | 'md' | 'lg'", default: "\u2014", description: "Key size" },
      { name: "separator", type: "ReactNode", default: "\u2014", description: "Separator between keys" },
    ],
    code: "import { Kbd, KbdGroup } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <KbdGroup separator=\"+\">\n      <Kbd keys=\"cmd\" />\n      <Kbd keys=\"shift\" />\n      <Kbd>P</Kbd>\n    </KbdGroup>\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <KbdDemo />}
    />
  );
}
