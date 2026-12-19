import { Button, Card, KeyValueList } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">All style variants</p>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Card
            title="Default Card"
            description="A clean container with standard shadow and default borders."
            buttonLabel="Open checklist"
          />
          <Card
            title="Glass Workspace"
            description="Translucent card layout with subtle depth backdrop blur."
            variant="glass"
            buttonLabel="Explore"
          />
          <Card
            title="Outlined Style"
            description="Ideal for clean, high-contrast flat layout frameworks."
            variant="outlined"
            buttonLabel="Read notes"
          />
          <Card
            title="Minimal Card"
            description="A low-emphasis borderless option for nested content cells."
            variant="minimal"
            buttonLabel="View docs"
          />
          <Card
            title="Gradient Highlight"
            description="Accent visual gradient highlights to grab user attention."
            variant="gradient"
            buttonLabel="Open workspace"
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Card sizes</p>
        <div className="grid items-start gap-4 sm:grid-cols-3">
          <Card size="sm" title="Small Card" description="Compact spacing parameters." buttonLabel="Compact Action" />
          <Card size="md" title="Medium Card" description="Standard spacing options." buttonLabel="Medium Action" />
          <Card size="lg" title="Large Card" description="Comfortable loose padding spacing." buttonLabel="Large Action" />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Orientations & images</p>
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

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Grouped actions</p>
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            eyebrow="Open source"
            title="NitroUI"
            description="A typed React component library with 54 components and 15 themes."
            actions={
              <>
                <Button size="sm" variant="white">
                  Live
                </Button>
                <Button size="sm" variant="white" appearance="outlined">
                  GitHub
                </Button>
              </>
            }
          />
          <Card
            title="Release checklist"
            description="Ship a release with docs, changelog and examples in one pass."
            buttonLabel=""
            showArrow={false}
          >
            <KeyValueList
              items={[
                { key: "Version", value: "2.4.0" },
                { key: "Status", value: "Ready" },
              ]}
            />
          </Card>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Linked cards</p>
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            title="Component documentation"
            description="Every prop, behavior and accessibility note in one place."
            href="/docs"
            linkLabel="Open component documentation"
            buttonLabel=""
          />
          <Card
            eyebrow="External"
            title="NitroUI on GitHub"
            description="Source code, issues and releases for the whole library."
            href="https://github.com/NitroUI"
            external
            buttonLabel=""
            actions={
              <Button size="sm" variant="white" appearance="outlined">
                Star
              </Button>
            }
          />
        </div>
      </div>
    </div>
  );

  return <DemoSandbox render={renderDemo} />;
}
