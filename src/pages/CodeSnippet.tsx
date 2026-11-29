import React from "react";
import { CodeSnippet } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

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
          <CodeSnippet language="tsx" code={tsxSample} />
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

export default function CodeSnippetPage() {
  const item = {
    name: "CodeSnippet",
    description: "Shiki-highlighted code block with language label, line numbers and copy button.",
    props: [
      { name: "code", type: "string", default: "\u2014", description: "Source code to render" },
      { name: "language", type: "'tsx' | 'typescript' | 'css' | 'html' | 'json' | 'bash' | 'python' | \u2026", default: "\u2014", description: "Highlight grammar" },
      { name: "showLineNumbers", type: "boolean", default: "\u2014", description: "Show line gutter" },
      { name: "copyable", type: "boolean", default: "\u2014", description: "Show copy button" },
    ],
    code: "import { CodeSnippet } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return <CodeSnippet language=\"bash\" code=\"npm install @nitrobrain/ui\" />;\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <CodeSnippetDemo />}
    />
  );
}
