import React from "react";
import { Drawer } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function DrawerPage() {
  const item = {
    id: "drawer",
    name: "Drawer",
    description: "Slide-out sidebar container displaying detailed parameters, options, or settings.",
    props: [
      { name: "children", type: "React.ReactNode", default: "—", description: "Inner menu contents" },
      { name: "variant", type: "Variant", default: "'primary'", description: "Style theme variant" },
      { name: "direction", type: "'left' | 'right' | 'top' | 'bottom'", default: "'left'", description: "Slide position anchor" },
    ],
    code: "import { Drawer, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <Drawer>\n      <div className=\"space-y-4 p-4\">\n        <h3 className=\"text-lg font-bold\">Drawer Content</h3>\n        <p className=\"text-slate-600\">\n          This panel mounts directly to document.body via React Portals.\n        </p>\n        <Button size=\"sm\">Action</Button>\n      </div>\n    </Drawer>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <p className="text-xs font-semibold text-fg-muted mb-2">Drawer Position & Orientation Triggers:</p>
        <div className="flex flex-wrap gap-4 items-center justify-center bg-surface p-6 border rounded-xl border-line">
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-fg-subtle">Direction: Left</span>
            <Drawer direction="left" variant="primary">
              <div className="space-y-4 p-4">
                <h3 className="text-lg font-semibold">Left Drawer</h3>
                <p className="text-sm text-fg-muted">Mounts on the left viewport margin.</p>
              </div>
            </Drawer>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-fg-subtle">Direction: Right</span>
            <Drawer direction="right" variant="secondary">
              <div className="space-y-4 p-4">
                <h3 className="text-lg font-semibold">Right Drawer</h3>
                <p className="text-sm text-fg-muted">Mounts on the right viewport margin.</p>
              </div>
            </Drawer>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-fg-subtle">Direction: Top</span>
            <Drawer direction="top" variant="success">
              <div className="space-y-4 p-4 text-center">
                <h3 className="text-lg font-semibold">Top Drawer</h3>
                <p className="text-sm text-fg-muted">Mounts on the top viewport margin.</p>
              </div>
            </Drawer>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-fg-subtle">Direction: Bottom</span>
            <Drawer direction="bottom" variant="warning">
              <div className="space-y-4 p-4 text-center">
                <h3 className="text-lg font-semibold">Bottom Drawer</h3>
                <p className="text-sm text-fg-muted">Mounts on the bottom viewport margin.</p>
              </div>
            </Drawer>
          </div>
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
