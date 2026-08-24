import React from "react";
import { Banner, Card, PostCard } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function PostcardPage() {
  const item = {
    id: "postcard",
    name: "PostCard",
    description: "Premium visual card element customized for articles, previews, or feeds with metadata displays.",
    props: [
      { name: "title", type: "string", default: "—", description: "Title text descriptor" },
      { name: "description", type: "string", default: "—", description: "Article snippet text" },
      { name: "variant", type: "'default' | 'glass' | 'gradient' | 'minimal' | 'outlined'", default: "'default'", description: "Visual panel theme style" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Card sizing width constraints" },
      { name: "textSize", type: "'sm' | 'md' | 'lg'", default: "'sm'", description: "Text layout size options" },
      { name: "views", type: "number", default: "0", description: "Viewer counters" },
      { name: "date", type: "string", default: "—", description: "Date timestamp" },
      { name: "imageUrl", type: "string", default: "—", description: "Banner graphic preview URL" },
      { name: "tags", type: "string[]", default: "—", description: "Sub-badge categories" },
      { name: "orientation", type: "'vertical' | 'horizontal'", default: "'horizontal'", description: "Flow orientation layout alignment" },
    ],
    code: "import { PostCard } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <PostCard\n      title=\"Building Design Systems\"\n      description=\"How modular architectures elevate productivity across teams.\"\n      date=\"2026-08-23\"\n      views={42000}\n      imageUrl=\"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60\"\n      tags={[\"Design\", \"React\", \"Architecture\"]}\n    />\n  );\n}",
    renderDemo: () => (
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">All Style Variants (PostCard)</p>
          <div className="grid gap-6 md:grid-cols-2">
            <PostCard
              variant="default"
              title="Relational Database telemetries"
              description="A default structured style post card rendering standard data."
              views={42010} date="2026-08-18" tags={["postgres", "performance"]}
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
            />
            <PostCard
              variant="glass"
              title="Modern CSS Blur techniques"
              description="A premium glassmorphic visual card."
              views={1280} date="2026-08-17" tags={["css", "glassmorphism"]}
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
            />
            <PostCard
              variant="gradient"
              title="Dark Mode UI Guidelines"
              description="High-contrast dark card highlighting features."
              views={95610} date="2026-08-15" tags={["design", "darkmode"]}
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
            />
            <PostCard
              variant="outlined"
              title="Vite 7 Bundle optimization"
              description="Outlined flat design clean layouts."
              views={8420} date="2026-08-18" tags={["vite", "compilation"]}
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Orientation Alignments (Vertical vs Horizontal)</p>
          <div className="grid gap-6 md:grid-cols-2">
            <PostCard
              orientation="vertical"
              title="Vertical PostCard Layout"
              description="Vertical alignment stacking graphic image on top of standard detailed information card content."
              views={2400} date="2026-08-18" tags={["vertical"]}
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
            />
            <PostCard
              orientation="horizontal"
              title="Horizontal PostCard Layout"
              description="Side-by-side row display optimized for dense article indexes lists."
              views={5900} date="2026-08-18" tags={["horizontal"]}
              imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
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
