import { Timeline } from "@nitrobrain/ui";


import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-surface p-6 border border-line rounded-xl">
          <p className="text-xs font-semibold text-fg-muted mb-3">Simple Timeline Logs (Title + Timestamps)</p>
          <Timeline
            items={[
              { id: "l1", title: "Git pull master branch", timestamp: "08:15 AM" },
              { id: "l2", title: "npm install packages", timestamp: "08:18 AM" },
              { id: "l3", title: "Vite dev compiler startup", timestamp: "08:20 AM" },
            ]}
          />
        </div>

        <div className="bg-surface p-6 border border-line rounded-xl">
          <p className="text-xs font-semibold text-fg-muted mb-3">Detailed History Timeline (with descriptions)</p>
          <Timeline
            items={[
              { id: "h1", title: "Security Vulnerability Found", timestamp: "Yesterday, 04:30 PM", description: "Cross-Site Scripting (XSS) threat detected in input fields sanitizer middleware." },
              { id: "h2", title: "Hotfix Code Committed", timestamp: "Today, 10:15 AM", description: "Sanitized and checked regex configurations in all components inputs." },
              { id: "h3", title: "Automated Suite Tests Passed", timestamp: "Today, 11:00 AM", description: "All 18 core vitest suites ran clean with 100% test coverage." },
            ]}
          />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
