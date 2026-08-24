import React from "react";
import { Input } from "@nitrobrain/ui";
import { Search } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function InputsPage() {
  const item = {
    id: "input",
    name: "Input",
    description: "Standard text field supporting custom placeholder text, label fields, cleanable triggers, and secret password view toggles.",
    props: [
      { name: "label", type: "string", default: "—", description: "Floating helper description" },
      { name: "value", type: "string", default: "''", description: "Field input value" },
      { name: "onChange", type: "(e: React.ChangeEvent<HTMLInputElement>) => void", default: "—", description: "Change callback" },
      { name: "placeholder", type: "string", default: "—", description: "Default display helper text" },
      { name: "clearable", type: "boolean", default: "false", description: "Display quick-delete center button" },
      { name: "type", type: "'text' | 'password' | 'email' | 'search' ...", default: "'text'", description: "Input data type" },
      { name: "variant", type: "'outlined' | 'filled'", default: "'outlined'", description: "Theme style variant" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Input } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [query, setQuery] = useState(\"\");\n  const [password, setPassword] = useState(\"\");\n\n  return (\n    <div className=\"grid gap-4 md:grid-cols-2\">\n      <Input\n        label=\"Search Query\"\n        type=\"search\"\n        value={query}\n        onChange={(e) => setQuery(e.target.value)}\n        placeholder=\"Type to search...\"\n        clearable\n      />\n      <Input\n        label=\"Password\"\n        type=\"password\"\n        value={password}\n        onChange={(e) => setPassword(e.target.value)}\n        placeholder=\"Enter your password\"\n      />\n    </div>\n  );\n}",
    renderDemo: (state, setState) => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-3">Input Types and Interactions</p>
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
          <p className="text-xs font-semibold text-slate-500 mb-3">Style Variants (Outlined vs Filled)</p>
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
