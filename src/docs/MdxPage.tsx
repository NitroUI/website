import React from "react";
import { CodeSnippet, InfoCard, Panel, SimpleTable } from "@nitrobrain/ui";

import { mdxComponents } from "./mdx-components";
import type { ComponentPropDoc, DocsFrontmatter } from "./types";

const propColumns: Array<{ key: keyof ComponentPropDoc; header: string }> = [
  { key: "name", header: "Property" },
  { key: "type", header: "Type" },
  { key: "default", header: "Default" },
  { key: "description", header: "Description" },
];

export interface MdxPageProps {
  frontmatter: DocsFrontmatter;
  Content: React.ComponentType<{
    components?: Record<string, React.ElementType>;
  }>;
}

/**
 * Shared chrome for every MDX component page. The MDX file owns the prose and
 * live examples; this layout supplies the header, import snippet, typed props
 * table, and a canonical usage example.
 */
export default function MdxPage({ frontmatter, Content }: MdxPageProps) {
  const {
    name,
    description,
    category,
    importName = name.replace(/\s+/g, ""),
    props = [],
    code,
  } = frontmatter;

  return (
    <div className="space-y-6">
      <InfoCard
        title={name}
        description={description}
        badgeLabel={category ? `${category} component` : "Component documentation"}
      />

      <Panel
        title="Import"
        description="Import the component directly from the @nitrobrain/ui package."
      >
        <CodeSnippet
          language="typescript"
          code={`import { ${importName} } from "@nitrobrain/ui";`}
        />
      </Panel>

      <article className="ui-surface p-6 xl:p-8 [&>div]:mt-6">
        <Content components={mdxComponents} />
      </article>

      {props.length > 0 && (
        <Panel
          title="Properties reference"
          description="The full TypeScript API parameters supported by this component."
        >
          <SimpleTable columns={propColumns} rows={props} />
        </Panel>
      )}

      {code && (
        <Panel
          title="Usage example"
          description="Example JSX showing how to render and configure the component."
        >
          <CodeSnippet language="tsx" code={code} />
        </Panel>
      )}
    </div>
  );
}
