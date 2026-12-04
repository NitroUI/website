import { Tabs } from "@nitrobrain/ui";
import { BarChart3, Bell, Settings } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => {
      const tabItems = [
        { id: "overview", label: "Analytics Summary", icon: BarChart3, content: <div className="p-4 bg-surface border border-t-0 border-line text-fg-muted text-sm">Real-time aggregate network traffic logs.</div> },
        { id: "settings", label: "Workspace Settings", icon: Settings, content: <div className="p-4 bg-surface border border-t-0 border-line text-fg-muted text-sm">Configure database endpoints.</div> },
        { id: "notifications", label: "Alert Logs", icon: Bell, content: <div className="p-4 bg-surface border border-t-0 border-line text-fg-muted text-sm">View critical system crash logs.</div> },
      ];
      return (
        <div className="space-y-6 max-w-2xl">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Primary Style Tabs (standard border layout)</p>
            <Tabs variant="primary" items={tabItems} />
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Secondary Style Tabs (alternative pills layout)</p>
            <Tabs variant="secondary" items={tabItems} />
          </div>
        </div>
      );
    };
  
  return <DemoSandbox render={renderDemo} />;
}
