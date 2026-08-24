import React from "react";
import { Button } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function ButtonsPage() {
  const item = {
    id: "button",
    name: "Button",
    description: "Highly versatile button that supports fill styles, outlines, sizes, loading states, and disabled limits.",
    props: [
      { name: "variant", type: "Variant", default: "'primary'", description: "Color variant theme mapping" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Padding size scale" },
      { name: "appearance", type: "'filled' | 'outlined'", default: "'filled'", description: "Filled surface vs outlined border" },
      { name: "loading", type: "boolean", default: "false", description: "Display inline spinner indicator" },
      { name: "disabled", type: "boolean", default: "false", description: "Toggle interaction locks" },
    ],
    code: "import { Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"flex flex-wrap gap-3\">\n      <Button variant=\"primary\" size=\"md\">Primary Button</Button>\n      <Button variant=\"secondary\" appearance=\"outlined\">Outlined Button</Button>\n      <Button variant=\"success\">Success</Button>\n      <Button loading variant=\"info\">Loading State</Button>\n      <Button disabled variant=\"danger\">Disabled</Button>\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Filled color variants</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">Success</Button>
            <Button variant="info">Info</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="help">Help</Button>
            <Button variant="text">Text</Button>
            <Button variant="white">White</Button>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Outlined variants</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" appearance="outlined">Primary</Button>
            <Button variant="secondary" appearance="outlined">Secondary</Button>
            <Button variant="success" appearance="outlined">Success</Button>
            <Button variant="info" appearance="outlined">Info</Button>
            <Button variant="warning" appearance="outlined">Warning</Button>
            <Button variant="danger" appearance="outlined">Danger</Button>
            <Button variant="help" appearance="outlined">Help</Button>
            <Button variant="text" appearance="outlined">Text</Button>
            <Button variant="white" appearance="outlined">White</Button>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Sizing and states</p>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Small size</Button>
            <Button size="md">Medium size</Button>
            <Button size="lg">Large size</Button>
            <Button loading variant="primary">Processing</Button>
            <Button disabled variant="primary">Disabled button</Button>
            <Button fullWidth variant="secondary">Full Width Button</Button>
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
