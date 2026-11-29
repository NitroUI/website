import React from "react";
import { Popover, Button } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

function PopoverDemo() {

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Placements (click)</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["top", "bottom", "left", "right"] as const).map((p) => (
            <Popover key={p}>
              <Popover.Trigger>
                <Button appearance="outlined" variant="primary">{p}</Button>
              </Popover.Trigger>
              <Popover.Content placement={p}>
                <p className="text-sm text-fg-muted">Placed {p}.</p>
              </Popover.Content>
            </Popover>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Hover trigger</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <Popover trigger="hover">
            <Popover.Trigger>
              <Button>Hover me</Button>
            </Popover.Trigger>
            <Popover.Content placement="right">
              <p className="text-sm text-fg-muted">Opens on hover.</p>
            </Popover.Content>
          </Popover>
        </div>
      </div>
    </div>
  );
}

export default function PopoverPage() {
  const item = {
    name: "Popover",
    description: "Floating content anchored to a trigger, opened by click or hover, with 12 placements.",
    props: [
      { name: "placement", type: "'top' | 'bottom' | 'left' | 'right' (+ '-start' / '-end')", default: "\u2014", description: "Popover.Content position" },
      { name: "trigger", type: "'click' | 'hover'", default: "'click'", description: "Open interaction" },
      { name: "open", type: "boolean", default: "\u2014", description: "Controlled open state" },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state" },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "\u2014", description: "Open change callback" },
      { name: "offset", type: "number", default: "\u2014", description: "Distance from trigger" },
      { name: "arrow", type: "boolean", default: "\u2014", description: "Popover.Content: show arrow" },
    ],
    code: "import { Popover, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <Popover>\n      <Popover.Trigger>\n        <Button appearance=\"outlined\">Open popover</Button>\n      </Popover.Trigger>\n      <Popover.Content placement=\"bottom\">\n        <p>Popover content goes here.</p>\n      </Popover.Content>\n    </Popover>\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <PopoverDemo />}
    />
  );
}
