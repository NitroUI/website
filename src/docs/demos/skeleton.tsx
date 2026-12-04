import { Skeleton } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">All Shape Formats</p>
          <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
            <div className="flex flex-col gap-2 w-full max-w-sm">
              <span className="text-xs text-fg-subtle">Line Shape:</span>
              <Skeleton variant="line" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-fg-subtle">Circle Shape:</span>
              <Skeleton variant="circle" />
            </div>
            <div className="flex flex-col gap-2 w-full max-w-sm">
              <span className="text-xs text-fg-subtle">Block Shape:</span>
              <Skeleton variant="block" />
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">Visual Layout Mock Setup (Simulating Feed Cards Loading)</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4 p-4 border border-line rounded-2xl bg-surface shadow-sm">
              <div className="flex items-center gap-3">
                <Skeleton variant="circle" />
                <div className="space-y-3 flex-1">
                  <Skeleton variant="line" />
                  <Skeleton variant="line" />
                </div>
              </div>
              <Skeleton variant="block" />
            </div>

            <div className="space-y-4 p-4 border border-line rounded-2xl bg-surface shadow-sm">
              <div className="flex items-center gap-3">
                <Skeleton variant="circle" />
                <div className="space-y-3 flex-1">
                  <Skeleton variant="line" />
                  <Skeleton variant="line" />
                </div>
              </div>
              <Skeleton variant="block" />
            </div>
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
