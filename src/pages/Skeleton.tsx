import React from "react";
import { Skeleton } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function SkeletonPage() {
  const item = {
    id: "skeleton",
    name: "Skeleton",
    description: "Pulsing layout block to represent content blocks during async load cycles.",
    props: [
      { name: "variant", type: "'line' | 'circle' | 'block'", default: "'line'", description: "Visual shape format representation" },
    ],
    code: "import { Skeleton } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <div className=\"space-y-3\">\n      <Skeleton />\n      <Skeleton variant=\"circle\" />\n      <Skeleton variant=\"block\" />\n    </div>\n  );\n}",
    renderDemo: () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">All Shape Formats</p>
          <div className="flex flex-wrap gap-4 items-center bg-white p-4 border rounded-xl">
            <div className="flex flex-col gap-2 w-full max-w-[200px]">
              <span className="text-xs text-slate-400">Line Shape:</span>
              <Skeleton variant="line" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-slate-400">Circle Shape:</span>
              <Skeleton variant="circle" />
            </div>
            <div className="flex flex-col gap-2 w-full max-w-[200px]">
              <span className="text-xs text-slate-400">Block Shape:</span>
              <Skeleton variant="block" />
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Visual Layout Mock Setup (Simulating Feed Cards Loading)</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4 p-4 border border-slate-200 rounded-2xl bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <Skeleton variant="circle" />
                <div className="space-y-2 flex-1">
                  <Skeleton variant="line" />
                  <Skeleton variant="line" />
                </div>
              </div>
              <Skeleton variant="block" />
            </div>

            <div className="space-y-4 p-4 border border-slate-200 rounded-2xl bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <Skeleton variant="circle" />
                <div className="space-y-2 flex-1">
                  <Skeleton variant="line" />
                  <Skeleton variant="line" />
                </div>
              </div>
              <Skeleton variant="block" />
            </div>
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
