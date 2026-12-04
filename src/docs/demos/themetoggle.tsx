import { ThemeToggle } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6 max-w-lg mx-auto">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Segmented Mode (Default)</p>
          <div className="p-4 border border-line rounded-2xl bg-surface flex flex-wrap items-center justify-center gap-4">
            <ThemeToggle size="sm" />
            <ThemeToggle size="md" showLabels />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Dropdown Mode (All Themes)</p>
          <div className="p-4 border border-line rounded-2xl bg-surface flex justify-center">
            <ThemeToggle mode="dropdown" size="sm" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Custom Theme Subset</p>
          <div className="p-4 border border-line rounded-2xl bg-surface flex justify-center">
            <ThemeToggle
              mode="segmented"
              size="sm"
              showLabels
              themes={["dark", "white", "nitro", "sakura"]}
            />
          </div>
        </div>
      </div>
    );

  return <DemoSandbox render={renderDemo} />;
}
