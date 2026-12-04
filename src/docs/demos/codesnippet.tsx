import { CodeSnippet } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

const tsxSample = `export function Hello() {
  return <h1>Hello NitroUI</h1>;
}`;

const jsonSample = `{
  "name": "@nitrobrain/ui",
  "version": "1.0.0"
}`;

function CodeSnippetDemo() {

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">TSX</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <CodeSnippet title="Hello.tsx" language="tsx" code={tsxSample} />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Bash without line numbers</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <CodeSnippet language="bash" showLineNumbers={false} code="npm install @nitrobrain/ui" />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">JSON, not copyable</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <CodeSnippet language="json" copyable={false} code={jsonSample} />
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <CodeSnippetDemo />;

  return <DemoSandbox render={renderDemo} />;
}
