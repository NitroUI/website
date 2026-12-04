import { Button } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Filled color variants</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">Success</Button>
            <Button variant="info">Info</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="help">Help</Button>
            <Button variant="text">Text</Button>
            <Button variant="white">White</Button>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Outlined variants</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" appearance="outlined">Primary</Button>
            <Button variant="secondary" appearance="outlined">Secondary</Button>
            <Button variant="success" appearance="outlined">Success</Button>
            <Button variant="info" appearance="outlined">Info</Button>
            <Button variant="warning" appearance="outlined">Warning</Button>
            <Button variant="danger" appearance="outlined">Danger</Button>
            <Button variant="help" appearance="outlined">Help</Button>
            <Button variant="text" appearance="outlined">Text</Button>
            <Button variant="white" appearance="outlined">White</Button>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Sizing and states</p>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Small size</Button>
            <Button size="md">Medium size</Button>
            <Button size="lg">Large size</Button>
            <Button loading variant="primary">Processing</Button>
            <Button disabled variant="primary">Disabled button</Button>
            <Button fullWidth variant="secondary">Full Width Button</Button>
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
