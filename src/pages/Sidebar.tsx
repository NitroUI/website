import React from "react";
import { Divider, Sidebar } from "@nitrobrain/ui";
import {
  FileText,
  Home,
  Layers,
  User,
  LogOut
} from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SidebarPage() {
  const item = {
    id: "sidebar",
    name: "Sidebar",
    description: "Vertical collateral menu that supports collapsible structures, header titles, badge highlights, and multi-level sections.",
    props: [
      { name: "sections", type: "SidebarSection[]", default: "[]", description: "Grouping of menu titles and links" },
      { name: "activeItemId", type: "string", default: "—", description: "Highlighted link item ID" },
      { name: "onItemSelect", type: "(id: string) => void", default: "—", description: "Link action handler" },
      { name: "logo", type: "React.ReactNode", default: "—", description: "Brand header item" },
      { name: "footer", type: "React.ReactNode", default: "—", description: "Sticky footnote info panel" },
      { name: "sticky", type: "boolean", default: "true", description: "Locks layout position" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Sidebar } from \"@nitrobrain/ui\";\nimport { Home, FileText, Settings, User } from \"lucide-react\";\n\nexport default function Example() {\n  const [active, setActive] = useState(\"home\");\n\n  const sections = [\n    {\n      title: \"Navigation\",\n      items: [\n        { id: \"home\", label: \"Overview\", icon: Home },\n        { id: \"docs\", label: \"Documentation\", icon: FileText, badge: 12 }\n      ]\n    },\n    {\n      title: \"Account\",\n      items: [\n        { id: \"profile\", label: \"Profile\", icon: User },\n        { id: \"settings\", label: \"Settings\", icon: Settings }\n      ]\n    }\n  ];\n\n  return (\n    <Sidebar\n      sections={sections}\n      activeItemId={active}\n      onItemSelect={setActive}\n      sticky={false}\n    />\n  );\n}",
    renderDemo: (state, setState) => {
      const sections = [
        {
          title: "Dashboard Options",
          items: [
            { id: "over", label: "Server Status", icon: Home },
            { id: "logs", label: "Console logs", icon: FileText, badge: 12 },
          ],
        },
        {
          title: "System Config",
          items: [
            { id: "users", label: "Access keys", icon: User },
            { id: "out", label: "Sign out", icon: LogOut },
          ],
        },
      ];
      return (
        <div className="grid gap-6 lg:grid-cols-[272px_minmax(0,1fr)] items-start">
          <Sidebar
            sections={sections}
            activeItemId={state.sidebarItemDemo || "over"}
            onItemSelect={(id) => setState({ sidebarItemDemo: id })}
            logo={<span className="font-semibold text-info flex items-center gap-1.5"><Layers className="h-4 w-4" /> CloudConsole</span>}
            footer={<span className="text-[10px] text-fg-subtle">Host: aws-us-east-2</span>}
            className="rounded-2xl border border-line"
          />

          <div className="bg-surface border rounded-2xl p-6 text-sm space-y-4 border-line">
            <p className="font-medium text-fg">Dynamic Sandbox Selection Context</p>
            <p>Active Menu Item ID: <strong className="text-info">{state.sidebarItemDemo || "over"}</strong></p>
            <Divider />
            <div className="text-fg-muted text-xs">
              This panel represents the main content viewport which updates dynamically relative to the sidebar selected index.
            </div>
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
