import { Button, EmptyState } from "@nitrobrain/ui";
import { Mail, Search } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Empty Search State</p>
          <div className="border border-line rounded-2xl bg-surface p-6 max-w-md mx-auto">
            <EmptyState
              icon={<Search className="h-8 w-8 text-fg-subtle" />}
              title="No matching query found"
              description="Your search criteria did not match any files or variables in this repository. Try checking query spelling."
              action={<Button size="sm">Reset Filters</Button>}
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Empty Inbox State</p>
          <div className="border border-line rounded-2xl bg-surface p-6 max-w-md mx-auto">
            <EmptyState
              icon={<Mail className="h-8 w-8 text-fg-subtle" />}
              title="Inbox is completely clear"
              description="No unread warnings or telemetry alarms logged inside your developer inbox."
            />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
