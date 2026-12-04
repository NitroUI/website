import { Badge } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6 bg-surface p-6 border rounded-xl border-line">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Color Variants</p>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Sizing Scale</p>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge size="sm">Small size</Badge>
            <Badge size="md">Medium size</Badge>
            <Badge size="lg">Large size</Badge>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Rounded Borders options</p>
          <div className="flex flex-wrap gap-2 items-center">
            <Badge rounded={false} variant="primary">Square (rounded-md)</Badge>
            <Badge rounded variant="primary">Pill (rounded-full)</Badge>
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
