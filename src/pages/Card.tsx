import React from "react";
import { Card } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function CardPage() {
  const item = {
    id: "card",
    name: "Card",
    description: "Cards are used to display styled content chunks, links, or CTA buttons.",
    props: [
      { name: "title", type: "string", default: "—", description: "Title text" },
      { name: "description", type: "string", default: "—", description: "Description paragraphs" },
      { name: "variant", type: "'default' | 'glass' | 'gradient' | 'minimal' | 'outlined'", default: "'default'", description: "Visual appearance style" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Padding size scale selection" },
      { name: "orientation", type: "'vertical' | 'horizontal'", default: "'vertical'", description: "Layout alignment orientation" },
      { name: "buttonLabel", type: "string", default: "'Learn More'", description: "CTA button text" },
      { name: "imageUrl", type: "string", default: "—", description: "Card background or accent image" },
    ],
    code: "import { Card } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"grid gap-4 md:grid-cols-2\">\n      <Card\n        title=\"Launch Checklist\"\n        description=\"Everything you need to prepare your next release.\"\n        buttonLabel=\"Open Checklist\"\n      />\n      <Card\n        variant=\"glass\"\n        title=\"Glass Workspace\"\n        description=\"A translucent surface with subtle depth and backdrop blur.\"\n        buttonLabel=\"Explore\"\n      />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">All Style Variants</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card title="Default Card" description="A clean container with standard shadow and default borders." buttonLabel="Open checklist" />
            <Card title="Glass Workspace" description="Translucent card layout with subtle depth backdrop blur." variant="glass" buttonLabel="Explore" />
            <Card title="Outlined Style" description="Ideal for clean, high-contrast flat layout frameworks." variant="outlined" buttonLabel="Read notes" />
            <Card title="Minimal Card" description="A low-emphasis borderless option for nested content cells." variant="minimal" buttonLabel="View docs" />
            <Card title="Gradient Highlight" description="Accent visual gradient highlights to grab user attention." variant="gradient" buttonLabel="Open workspace" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Card Sizes</p>
          <div className="grid gap-4 sm:grid-cols-3 items-start">
            <Card size="sm" title="Small Card" description="Compact spacing parameters." buttonLabel="Compact Action" />
            <Card size="md" title="Medium Card" description="Standard spacing options." buttonLabel="Medium Action" />
            <Card size="lg" title="Large Card" description="Comfortable loose padding spacing." buttonLabel="Large Action" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Orientations & Images</p>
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
    ),
  };
  
  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={item.renderDemo}
    />
  );
}
