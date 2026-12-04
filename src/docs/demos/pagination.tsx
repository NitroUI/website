import { Pagination } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Pagination - Start State (Page 1 of 5)</p>
          <Pagination
            currentPage={state.pagDemo1 || 1}
            totalPages={5}
            onPageChange={(p) => setState({ pagDemo1: p })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Pagination - Middle State (Page 3 of 10)</p>
          <Pagination
            currentPage={state.pagDemo2 || 3}
            totalPages={10}
            onPageChange={(p) => setState({ pagDemo2: p })}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Pagination - End State (Page 15 of 15)</p>
          <Pagination
            currentPage={state.pagDemo3 || 15}
            totalPages={15}
            onPageChange={(p) => setState({ pagDemo3: p })}
          />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
