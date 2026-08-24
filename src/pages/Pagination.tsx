import React from "react";
import { Pagination } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function PaginationPage() {
  const item = {
    id: "pagination",
    name: "Pagination",
    description: "Paging controls displaying previous, next, and current page numbers.",
    props: [
      { name: "currentPage", type: "number", default: "1", description: "Current page index" },
      { name: "totalPages", type: "number", default: "1", description: "Overall page counts" },
      { name: "onPageChange", type: "(page: number) => void", default: "—", description: "Change callback" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Pagination } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [page, setPage] = useState(1);\n\n  return (\n    <Pagination\n      currentPage={page}\n      totalPages={5}\n      onPageChange={setPage}\n    />\n  );\n}",
    renderDemo: (state, setState) => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Pagination - Start State (Page 1 of 5)</p>
          <Pagination
            currentPage={state.pagDemo1 || 1}
            totalPages={5}
            onPageChange={(p) => setState({ pagDemo1: p })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Pagination - Middle State (Page 3 of 10)</p>
          <Pagination
            currentPage={state.pagDemo2 || 3}
            totalPages={10}
            onPageChange={(p) => setState({ pagDemo2: p })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2">Pagination - End State (Page 15 of 15)</p>
          <Pagination
            currentPage={state.pagDemo3 || 15}
            totalPages={15}
            onPageChange={(p) => setState({ pagDemo3: p })}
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
