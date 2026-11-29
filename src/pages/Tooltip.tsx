import React from "react";
import {
  Badge,
  Button,
  IconButton,
  Tooltip
} from "@nitrobrain/ui";
import { Settings } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function TooltipPage() {
  const item = {
    id: "tooltip",
    name: "Tooltip",
    description: "Hover popover displaying contextual guidance text on button inputs.",
    props: [
      { name: "content", type: "string", default: "—", description: "Display explanation text description" },
      { name: "children", type: "React.ReactNode", default: "—", description: "Target interaction node" },
    ],
    code: "import { Tooltip, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <Tooltip content=\"Helpful tooltip prompt\">\n      <Button variant=\"help\" appearance=\"outlined\">\n        Hover Over Me\n      </Button>\n    </Tooltip>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <p className="text-xs font-semibold text-fg-muted">Hover over different triggers to test Tooltips:</p>
        <div className="flex flex-wrap gap-4 items-center justify-center bg-surface p-6 border rounded-xl border-line">
          <Tooltip content="Purges Redis data cache immediately. Action cannot be undone.">
            <Button variant="danger">Hover Danger Button</Button>
          </Tooltip>

          <Tooltip content="Quick configure dashboard rails layout.">
            <IconButton icon={<Settings className="h-4 w-4" />} label="Configure" />
          </Tooltip>

          <Tooltip content="Build status matches green 99.9% uptime guidelines.">
            <Badge variant="success">Hover Status Badge</Badge>
          </Tooltip>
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
