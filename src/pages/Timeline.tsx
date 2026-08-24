import React from "react";
import { Timeline } from "@nitrobrain/ui";
import { History } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function TimelinePage() {
  const item = {
    id: "timeline",
    name: "Timeline",
    description: "Chronological chain of status logs, notes, or history events.",
    props: [
      { name: "items", type: "TimelineItem[]", default: "[]", description: "List of details: id, title, timestamp, and optional description" },
    ],
    code: "import { Timeline } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const items = [\n    { id: \"1\", title: \"Git pull main branch\", timestamp: \"08:15 AM\" },\n    { id: \"2\", title: \"npm install dependencies\", timestamp: \"08:18 AM\" },\n    { id: \"3\", title: \"Vite dev server startup\", timestamp: \"08:20 AM\" }\n  ];\n\n  return <Timeline items={items} />;\n}",
    renderDemo: () => (
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-6 border border-slate-100 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-3">Simple Timeline Logs (Title + Timestamps)</p>
          <Timeline
            items={[
              { id: "l1", title: "Git pull master branch", timestamp: "08:15 AM" },
              { id: "l2", title: "npm install packages", timestamp: "08:18 AM" },
              { id: "l3", title: "Vite dev compiler startup", timestamp: "08:20 AM" },
            ]}
          />
        </div>

        <div className="bg-white p-6 border border-slate-100 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-3">Detailed History Timeline (with descriptions)</p>
          <Timeline
            items={[
              { id: "h1", title: "Security Vulnerability Found", timestamp: "Yesterday, 04:30 PM", description: "Cross-Site Scripting (XSS) threat detected in input fields sanitizer middleware." },
              { id: "h2", title: "Hotfix Code Committed", timestamp: "Today, 10:15 AM", description: "Sanitized and checked regex configurations in all components inputs." },
              { id: "h3", title: "Automated Suite Tests Passed", timestamp: "Today, 11:00 AM", description: "All 18 core vitest suites ran clean with 100% test coverage." },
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
