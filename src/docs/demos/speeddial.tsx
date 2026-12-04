import { SpeedDial } from "@nitrobrain/ui";
import { Check, Download, Mail } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
      const actions = [
        { id: "mail", label: "Email Report", icon: Mail, onClick: () => setState({ dialLastAction: "Email Triggered" }) },
        { id: "save", label: "Save Draft", icon: Check, onClick: () => setState({ dialLastAction: "Draft Saved" }) },
        { id: "download", label: "Export File", icon: Download, onClick: () => setState({ dialLastAction: "File Exported" }) },
      ];
      return (
        <div className="space-y-6">
          <div className="text-sm font-medium text-fg-soft">
            Last Action: <strong className="text-info">{state.dialLastAction || "None"}</strong>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="relative min-h-32 border border-line rounded-xl bg-inset p-4 flex flex-col justify-end items-end">
              <span className="absolute top-4 left-3 text-xs font-semibold text-fg-muted">Direction: UP</span>
              <SpeedDial direction="up" actions={actions} />
            </div>

            <div className="relative min-h-32 border border-line rounded-xl bg-inset p-4 flex flex-col justify-start items-end">
              <span className="absolute bottom-3 left-3 text-xs font-semibold text-fg-muted">Direction: DOWN</span>
              <SpeedDial direction="down" actions={actions} />
            </div>

            <div className="relative min-h-32 border border-line rounded-xl bg-inset p-4 flex flex-col justify-end items-end">
              <span className="absolute top-4 left-3 text-xs font-semibold text-fg-muted">Direction: LEFT</span>
              <SpeedDial direction="left" actions={actions} />
            </div>

            <div className="relative min-h-32 border border-line rounded-xl bg-inset p-4 flex flex-col justify-end items-start">
              <span className="absolute top-4 right-3 text-xs font-semibold text-fg-muted">Direction: RIGHT</span>
              <SpeedDial direction="right" actions={actions} />
            </div>
          </div>
        </div>
      );
    };
  
  return <DemoSandbox render={renderDemo} />;
}
