import { Divider, Sidebar } from "@nitrobrain/ui";
import { FileText, Home, Layers, User, LogOut } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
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
    };

  return <DemoSandbox render={renderDemo} />;
}
