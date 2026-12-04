import { Divider } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6 py-4">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Plain Divider Line</p>
          <div className="bg-surface p-4 border border-line rounded-xl">
            <p className="text-sm text-fg-muted mb-4">Content block A</p>
            <Divider />
            <p className="text-sm text-fg-muted mt-4">Content block B</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Divider with Center Text Label</p>
          <div className="bg-surface p-4 border border-line rounded-xl">
            <Divider label="OR CONNECT WITH" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Divider with Icon/Special Emoji Label</p>
          <div className="bg-surface p-4 border border-line rounded-xl">
            <Divider label="FEATURED SECTION" />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
