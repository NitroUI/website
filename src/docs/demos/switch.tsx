import { Switch } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
      const active = state.switchVal ?? true;
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">All Color Variants (When Checked)</p>
            <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
              <Switch label="Primary" variant="primary" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Secondary" variant="secondary" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Success" variant="success" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Warning" variant="warning" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Danger" variant="danger" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Help" variant="help" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Info" variant="info" checked={active} onChange={(v) => setState({ switchVal: v })} />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Size Variations</p>
            <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
              <Switch label="Small Size (sm)" size="sm" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Medium Size (md)" size="md" checked={active} onChange={(v) => setState({ switchVal: v })} />
              <Switch label="Large Size (lg)" size="lg" checked={active} onChange={(v) => setState({ switchVal: v })} />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Disabled Switch State</p>
            <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border rounded-xl border-line">
              <Switch label="Disabled (Off)" disabled checked={false} onChange={() => {}} />
              <Switch label="Disabled (On)" disabled checked={true} onChange={() => {}} />
            </div>
          </div>
        </div>
      );
    };
  
  return <DemoSandbox render={renderDemo} />;
}
