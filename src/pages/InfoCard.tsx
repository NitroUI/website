import React from "react";
import { InfoCard } from "@nitrobrain/ui";
import { Sparkles, Terminal } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function InfoCardPage() {
  const item = {
    id: "infocard",
    name: "InfoCard",
    description: "A prominent card hero surface displaying component titles, descriptions, and customizable badge icons.",
    props: [
      { name: "title", type: "string", default: "—", description: "Main prominent title header text" },
      { name: "description", type: "string", default: "—", description: "Subtitle description paragraph" },
      { name: "badgeLabel", type: "string", default: "'Component documentation'", description: "Label text shown inside the top pill badge" },
      { name: "badgeIcon", type: "React.ReactNode", default: "<Layers />", description: "Icon element embedded inside the top badge" },
      { name: "className", type: "string", default: "''", description: "Additional CSS classes to apply to the card wrapper" },
    ],
    code: `<InfoCard\n  title="InfoCard"\n  description="Hero header with badge and title for page layouts."\n  badgeLabel="Documentation"\n  badgeIcon={<Sparkles className="h-3.5 w-3.5" />}\n/>`,
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Default InfoCard</p>
          <InfoCard
            title="Telemetry Dashboard"
            description="Real-time telemetry and resource usage statistics across server nodes."
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Custom Badge and Icon</p>
          <InfoCard
            title="Developer Quickstart"
            description="Get up and running with NitroUI in less than 5 minutes using modern bundlers."
            badgeLabel="API Quickstart"
            badgeIcon={<Sparkles className="h-3.5 w-3.5 text-indigo-600" />}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">CLI / Terminal Context</p>
          <InfoCard
            title="Command Line Interface"
            description="Manage design tokens and automate component imports with the Nitro CLI."
            badgeLabel="CLI Tools"
            badgeIcon={<Terminal className="h-3.5 w-3.5 text-emerald-600" />}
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
