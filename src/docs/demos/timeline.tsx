import { Timeline } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
    <div className="space-y-6">
      <div className="bg-surface p-6 border border-line rounded-xl">
        <p className="text-xs font-semibold text-fg-muted mb-4">
          Experience Timeline (Cards, Current Role, Bullets & Tags)
        </p>
        <Timeline
          items={[
            {
              id: "nitrobrain",
              title: "Full-Stack & Open-Source Engineer",
              subtitle: "NitroBrain",
              meta: "Remote",
              timestamp: "Sep 2024 — Present",
              current: true,
              description:
                "Maintainer of the NitroBrain ecosystem: design system, developer tools, an OS and a learning platform.",
              bullets: [
                "Design and ship NitroUI, a typed React component library with 15 themes and 50+ components.",
                "Lead the architecture of NitroBrain Labs, an LMS built with Next.js and TypeScript.",
                "Own release tooling, CI workflows and developer experience across the organization.",
              ],
              tags: ["TypeScript", "React", "Next.js", "C#", "Lua", "Rust"],
            },
            {
              id: "itpark",
              title: "Full-Stack Software Engineer",
              subtitle: "IT PARK Uzbekistan",
              meta: "Uzbekistan",
              timestamp: "Oct 2023 — Feb 2025",
              description:
                "Built and shipped full-stack product features for one of Central Asia's largest IT ecosystems.",
              bullets: [
                "Delivered end-to-end features across React, Vue and ASP.NET services.",
                "Worked with product and design to turn requirements into accessible interfaces.",
                "Contributed to shared component libraries and internal engineering standards.",
              ],
              tags: ["React", "Vue", "ASP.NET", "TypeScript", "SQL"],
            },
          ]}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-surface p-6 border border-line rounded-xl">
          <p className="text-xs font-semibold text-fg-muted mb-3">
            Compact Logs (Title + Timestamp)
          </p>
          <Timeline
            variant="compact"
            items={[
              { id: "l1", title: "Git pull master branch", timestamp: "08:15 AM" },
              { id: "l2", title: "npm install packages", timestamp: "08:18 AM" },
              { id: "l3", title: "Vite dev compiler startup", timestamp: "08:20 AM" },
            ]}
          />
        </div>

        <div className="bg-surface p-6 border border-line rounded-xl">
          <p className="text-xs font-semibold text-fg-muted mb-3">
            Compact History (with descriptions)
          </p>
          <Timeline
            variant="compact"
            items={[
              {
                id: "h1",
                title: "Security Vulnerability Found",
                timestamp: "Yesterday, 04:30 PM",
                description:
                  "Cross-Site Scripting (XSS) threat detected in input fields sanitizer middleware.",
              },
              {
                id: "h2",
                title: "Hotfix Code Committed",
                timestamp: "Today, 10:15 AM",
                description: "Sanitized and checked regex configurations in all components inputs.",
              },
              {
                id: "h3",
                title: "Automated Suite Tests Passed",
                timestamp: "Today, 11:00 AM",
                description: "All 18 core vitest suites ran clean with 100% test coverage.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );

  return <DemoSandbox render={renderDemo} />;
}
