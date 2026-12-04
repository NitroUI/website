import { Input } from "@nitrobrain/ui";


import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">Input Types and Interactions</p>
          <div className="grid gap-4 md:grid-cols-3">
            <Input
              label="Standard Text Field"
              value={state.inputText || ""}
              onChange={(e) => setState({ inputText: e.target.value })}
              placeholder="Type default value..."
            />
            <Input
              label="Clearable Field"
              value={state.inputClear || "Clear me easily!"}
              onChange={(e) => setState({ inputClear: e.target.value })}
              clearable
            />
            <Input
              label="Secure Password Input"
              type="password"
              value={state.inputPassword || ""}
              onChange={(e) => setState({ inputPassword: e.target.value })}
              placeholder="Enter secure secret keys..."
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-3">Style Variants (Outlined vs Filled)</p>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Outlined Input (Default)"
              variant="outlined"
              value={state.inputOut || ""}
              onChange={(e) => setState({ inputOut: e.target.value })}
              placeholder="Outlined borders focus design..."
            />
            <Input
              label="Filled Input"
              variant="filled"
              value={state.inputFill || ""}
              onChange={(e) => setState({ inputFill: e.target.value })}
              placeholder="Solid filled background card..."
            />
          </div>
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
