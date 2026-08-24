import React from "react";
import { Alert, Panel, Tabs } from "@nitrobrain/ui";
import { BarChart3, Bell, Settings } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function TabsPage() {
  const item = {
    id: "tabs",
    name: "Tabs",
    description: "Horizontal layout buttons to partition content sections inside the same page view.",
    props: [
      { name: "items", type: "TabItem[]", default: "[]", description: "Panel segments with id, label, icon, and content details" },
      { name: "variant", type: "'primary' | 'secondary'", default: "'primary'", description: "Style variant" },
    ],
    code: "import { Tabs } from \"@nitrobrain/ui\";\nimport { BarChart3, Settings, Bell } from \"lucide-react\";\n\nexport default function Example() {\n  const tabs = [\n    { id: \"analytics\", label: \"Analytics\", icon: BarChart3, content: <p>Traffic logs.</p> },\n    { id: \"settings\", label: \"Settings\", icon: Settings, content: <p>Account preferences.</p> },\n    { id: \"alerts\", label: \"Alerts\", icon: Bell, content: <p>Notification center.</p> }\n  ];\n\n  return <Tabs items={tabs} variant=\"primary\" />;\n}",
    renderDemo: () => {
      const tabItems = [
        { id: "overview", label: "Analytics Summary", icon: BarChart3, content: <div className="p-4 bg-white border border-t-0 border-slate-200 rounded-b-2xl text-slate-600 text-sm">Real-time aggregate network traffic logs.</div> },
        { id: "settings", label: "Workspace Settings", icon: Settings, content: <div className="p-4 bg-white border border-t-0 border-slate-200 rounded-b-2xl text-slate-600 text-sm">Configure database endpoints.</div> },
        { id: "notifications", label: "Alert Logs", icon: Bell, content: <div className="p-4 bg-white border border-t-0 border-slate-200 rounded-b-2xl text-slate-600 text-sm">View critical system crash logs.</div> },
      ];
      return (
        <div className="space-y-8 max-w-2xl">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Primary Style Tabs (standard border layout)</p>
            <Tabs variant="primary" items={tabItems} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Secondary Style Tabs (alternative pills layout)</p>
            <Tabs variant="secondary" items={tabItems} />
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
