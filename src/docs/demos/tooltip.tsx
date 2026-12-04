import { Badge, Button, IconButton, Tooltip } from "@nitrobrain/ui";
import { Settings } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <p className="text-xs font-semibold text-fg-muted">Hover over different triggers to test Tooltips:</p>
        <div className="flex flex-wrap gap-4 items-center justify-center bg-surface p-6 border rounded-xl border-line">
          <Tooltip content="Purges Redis data cache immediately. Action cannot be undone.">
            <Button variant="danger">Hover Danger Button</Button>
          </Tooltip>

          <Tooltip content="Quick configure dashboard rails layout.">
            <IconButton icon={<Settings className="h-4 w-4" />} label="Configure" />
          </Tooltip>

          <Tooltip content="Build status matches green 99.9% uptime guidelines.">
            <Badge variant="success">Hover Status Badge</Badge>
          </Tooltip>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
