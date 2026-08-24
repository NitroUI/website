import React from "react";
import { SpeedDial } from "@nitrobrain/ui";
import {
  ArrowRight,
  Check,
  Download,
  Mail
} from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SpeeddialPage() {
  const item = {
    id: "speeddial",
    name: "SpeedDial",
    description: "Floating action button that reveals a radial menu of secondary options on click.",
    props: [
      { name: "actions", type: "SpeedDialAction[]", default: "[]", description: "Sub-action items containing id, label, icon, and click handler" },
      { name: "direction", type: "'up' | 'down' | 'left' | 'right'", default: "'up'", description: "Layout flow direction" },
    ],
    code: "import { SpeedDial } from \"@nitrobrain/ui\";\nimport { Plus, Check, Mail, Share2 } from \"lucide-react\";\n\nexport default function Example() {\n  const actions = [\n    { id: \"add\", label: \"Add Item\", icon: Plus, onClick: () => alert(\"Added\") },\n    { id: \"mail\", label: \"Send Email\", icon: Mail, onClick: () => alert(\"Mailed\") },\n    { id: \"share\", label: \"Share Link\", icon: Share2, onClick: () => alert(\"Shared\") }\n  ];\n\n  return <SpeedDial direction=\"up\" actions={actions} />;\n}",
    renderDemo: (state, setState) => {
      const actions = [
        { id: "mail", label: "Email Report", icon: Mail, onClick: () => setState({ dialLastAction: "Email Triggered" }) },
        { id: "save", label: "Save Draft", icon: Check, onClick: () => setState({ dialLastAction: "Draft Saved" }) },
        { id: "download", label: "Export File", icon: Download, onClick: () => setState({ dialLastAction: "File Exported" }) },
      ];
      return (
        <div className="space-y-6">
          <div className="text-sm font-medium text-slate-700">
            Last Action: <strong className="text-indigo-600">{state.dialLastAction || "None"}</strong>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative h-[220px] border border-slate-200 rounded-xl bg-slate-50 p-4 flex flex-col justify-end items-end">
              <span className="absolute top-3 left-3 text-xs font-semibold text-slate-500">Direction: UP</span>
              <SpeedDial direction="up" actions={actions} />
            </div>

            <div className="relative h-[220px] border border-slate-200 rounded-xl bg-slate-50 p-4 flex flex-col justify-start items-end">
              <span className="absolute bottom-3 left-3 text-xs font-semibold text-slate-500">Direction: DOWN</span>
              <SpeedDial direction="down" actions={actions} />
            </div>

            <div className="relative h-[220px] border border-slate-200 rounded-xl bg-slate-50 p-4 flex flex-col justify-end items-end">
              <span className="absolute top-3 left-3 text-xs font-semibold text-slate-500">Direction: LEFT</span>
              <SpeedDial direction="left" actions={actions} />
            </div>

            <div className="relative h-[220px] border border-slate-200 rounded-xl bg-slate-50 p-4 flex flex-col justify-end items-start">
              <span className="absolute top-3 right-3 text-xs font-semibold text-slate-500">Direction: RIGHT</span>
              <SpeedDial direction="right" actions={actions} />
            </div>
          </div>
        </div>
      );
    },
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
