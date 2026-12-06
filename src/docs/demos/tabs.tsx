import { Tabs } from "@nitrobrain/ui";
import { BarChart3, Bell, Settings } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";
const tabItems = [
  {
    id: "overview",
    label: "Analytics Summary",
    icon: BarChart3,
    content: (
      <div className="p-4 bg-surface text-sm">
        <h3 className="font-semibold text-fg">Workspace Overview</h3>
        <p className="mt-1 text-fg-muted">
          Monitor workspace activity, API requests, active users, and system performance.
        </p>
      </div>
    ),
  },
  {
    id: "settings",
    label: "Workspace Settings",
    icon: Settings,
    content: (
      <div className="p-4 bg-surface text-sm">
        <h3 className="font-semibold text-fg">Workspace Configuration</h3>
        <p className="mt-1 text-fg-muted">
          Manage workspace details, team permissions, integrations, and environment settings.
        </p>
      </div>
    ),
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    content: (
      <div className="p-4 bg-surface text-sm">
        <h3 className="font-semibold text-fg">Recent Notifications</h3>
        <p className="mt-1 text-fg-muted">
          Review system alerts, deployment updates, security events, and important workspace activity.
        </p>
      </div>
    ),
  },
];
export default function Demo() {
  const renderDemo = () => {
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
