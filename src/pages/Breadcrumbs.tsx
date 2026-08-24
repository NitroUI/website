import React from "react";
import { Breadcrumbs } from "@nitrobrain/ui";
import { Home } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function BreadcrumbsPage() {
  const item = {
    id: "breadcrumbs",
    name: "Breadcrumbs",
    description: "Horizontal chain of links displaying current location relative to site hierarchy.",
    props: [
      { name: "items", type: "BreadcrumbItem[]", default: "[]", description: "Array of levels containing label and optional href" },
    ],
    code: "import { Breadcrumbs } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const items = [\n    { label: \"Home\", href: \"/\" },\n    { label: \"Components\", href: \"/components\" },\n    { label: \"Breadcrumbs\" }\n  ];\n\n  return <Breadcrumbs items={items} />;\n}",
    renderDemo: () => (
      <div className="space-y-6 bg-white p-6 border border-slate-100 rounded-xl">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Single Level Path</p>
          <Breadcrumbs items={[{ label: "Overview Console" }]} />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Multi-Level Navigation Path</p>
          <Breadcrumbs
            items={[
              { label: "Home", href: "#" },
              { label: "Systems", href: "#" },
              { label: "Database Management" },
            ]}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Deep Nesting Path</p>
          <Breadcrumbs
            items={[
              { label: "Dashboard", href: "#" },
              { label: "Users Registry", href: "#" },
              { label: "Grace Hopper Profile", href: "#" },
              { label: "Access Security Credentials" },
            ]}
          />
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
