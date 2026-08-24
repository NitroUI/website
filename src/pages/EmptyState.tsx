import React from "react";
import { Button, EmptyState } from "@nitrobrain/ui";
import { Mail, Search } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function EmptystatePage() {
  const item = {
    id: "emptystate",
    name: "EmptyState",
    description: "Placeholder placeholder layout shown when data directories, files, or searches return zero records.",
    props: [
      { name: "title", type: "string", default: "—", description: "Header title text" },
      { name: "description", type: "string", default: "—", description: "Instruction summary text" },
      { name: "icon", type: "React.ReactNode", default: "—", description: "Centered banner logo" },
      { name: "action", type: "React.ReactNode", default: "—", description: "Primary action trigger" },
    ],
    code: "import { EmptyState, Button } from \"@nitrobrain/ui\";\nimport { Lightbulb } from \"lucide-react\";\n\nexport default function Example() {\n  return (\n    <EmptyState\n      title=\"No Results Found\"\n      description=\"Try refining your search terms or filter criteria.\"\n      icon={<Lightbulb className=\"h-8 w-8\" />}\n      action={<Button size=\"sm\">Reset Filters</Button>}\n    />\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Empty Search State</p>
          <div className="border border-slate-200 rounded-2xl bg-white p-6 max-w-xl mx-auto">
            <EmptyState
              icon={<Search className="h-8 w-8 text-slate-400" />}
              title="No matching query found"
              description="Your search criteria did not match any files or variables in this repository. Try checking query spelling."
              action={<Button size="sm">Reset Filters</Button>}
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Empty Inbox State</p>
          <div className="border border-slate-200 rounded-2xl bg-white p-6 max-w-xl mx-auto">
            <EmptyState
              icon={<Mail className="h-8 w-8 text-slate-400" />}
              title="Inbox is completely clear"
              description="No unread warnings or telemetry alarms logged inside your developer inbox."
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
