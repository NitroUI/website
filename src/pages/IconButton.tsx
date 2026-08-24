import React from "react";
import { IconButton } from "@nitrobrain/ui";
import {
  Bell,
  Check,
  Download,
  Mail,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2
} from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function IconbuttonPage() {
  const item = {
    id: "iconbutton",
    name: "IconButton",
    description: "Compact icon container optimized for utility actions, supporting tooltips or standalone bars.",
    props: [
      { name: "icon", type: "React.ReactNode", default: "—", description: "Lucide SVG or custom node" },
      { name: "label", type: "string", default: "—", description: "Accessibility aria-label descriptor" },
      { name: "variant", type: "'default' | 'primary' | 'danger'", default: "'default'", description: "Color theme variant" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Overall button size scale" },
    ],
    code: "import { IconButton } from \"@nitrobrain/ui\";\nimport { Plus, Download, Trash2 } from \"lucide-react\";\n\nexport default function Example() {\n  return (\n    <div className=\"flex gap-2\">\n      <IconButton icon={<Plus className=\"h-4 w-4\" />} label=\"Add Item\" variant=\"primary\" />\n      <IconButton icon={<Download className=\"h-4 w-4\" />} label=\"Download\" variant=\"default\" />\n      <IconButton icon={<Trash2 className=\"h-4 w-4\" />} label=\"Delete\" variant=\"danger\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Theme Variants</p>
          <div className="flex flex-wrap gap-3">
            <IconButton icon={<Plus className="h-4 w-4" />} label="Default" variant="default" />
            <IconButton icon={<Settings className="h-4 w-4" />} label="Primary action" variant="primary" />
            <IconButton icon={<Trash2 className="h-4 w-4" />} label="Danger action" variant="danger" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Size Selection</p>
          <div className="flex flex-wrap items-center gap-3">
            <IconButton icon={<Plus className="h-3 w-3" />} label="Add sm" size="sm" variant="primary" />
            <IconButton icon={<Plus className="h-4 w-4" />} label="Add md" size="md" variant="primary" />
            <IconButton icon={<Plus className="h-5 w-5" />} label="Add lg" size="lg" variant="primary" />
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
