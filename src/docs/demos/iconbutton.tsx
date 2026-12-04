import { IconButton } from "@nitrobrain/ui";
import { Plus, Settings, Trash2 } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Theme Variants</p>
          <div className="flex flex-wrap gap-3">
            <IconButton icon={<Plus className="h-4 w-4" />} label="Default" variant="default" />
            <IconButton icon={<Settings className="h-4 w-4" />} label="Primary action" variant="primary" />
            <IconButton icon={<Trash2 className="h-4 w-4" />} label="Danger action" variant="danger" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Size Selection</p>
          <div className="flex flex-wrap items-center gap-3">
            <IconButton icon={<Plus className="h-3 w-3" />} label="Add sm" size="sm" variant="primary" />
            <IconButton icon={<Plus className="h-4 w-4" />} label="Add md" size="md" variant="primary" />
            <IconButton icon={<Plus className="h-5 w-5" />} label="Add lg" size="lg" variant="primary" />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
