import { Card } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">All Style Variants</p>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <Card title="Default Card" description="A clean container with standard shadow and default borders." buttonLabel="Open checklist" />
            <Card title="Glass Workspace" description="Translucent card layout with subtle depth backdrop blur." variant="glass" buttonLabel="Explore" />
            <Card title="Outlined Style" description="Ideal for clean, high-contrast flat layout frameworks." variant="outlined" buttonLabel="Read notes" />
            <Card title="Minimal Card" description="A low-emphasis borderless option for nested content cells." variant="minimal" buttonLabel="View docs" />
            <Card title="Gradient Highlight" description="Accent visual gradient highlights to grab user attention." variant="gradient" buttonLabel="Open workspace" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">Card Sizes</p>
          <div className="grid gap-4 sm:grid-cols-3 items-start">
            <Card size="sm" title="Small Card" description="Compact spacing parameters." buttonLabel="Compact Action" />
            <Card size="md" title="Medium Card" description="Standard spacing options." buttonLabel="Medium Action" />
            <Card size="lg" title="Large Card" description="Comfortable loose padding spacing." buttonLabel="Large Action" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">Orientations & Images</p>
          <div className="grid gap-6 md:grid-cols-2">
            <Card
              title="Vertical Card with Image"
              description="A vertical layout featuring a header accent graphic image card."
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
              buttonLabel="Read Article"
            />
            <Card
              orientation="horizontal"
              title="Horizontal Card Layout"
              description="Row-style layout structure combining visual components together side-by-side."
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
              buttonLabel="Learn More"
            />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
