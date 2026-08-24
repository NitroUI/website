import React from "react";
import { ThemeToggle } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function ThemetogglePage() {
  const item = {
    id: "themetoggle",
    name: "ThemeToggle",
    description: "Simple switch button supporting system light/dark theme toggle.",
    props: [],
    code: "import { ThemeToggle } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"flex items-center gap-3\">\n      <span>Toggle Theme:</span>\n      <ThemeToggle />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="p-4 border border-slate-200 rounded-2xl bg-white flex justify-center max-w-[120px] mx-auto">
        <ThemeToggle />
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
