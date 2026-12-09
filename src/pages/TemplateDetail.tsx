import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Badge,
  Button,
  CodeSnippet,
  EmptyState,
  KeyValueList,
  Panel,
} from "@nitrobrain/ui";
import { ArrowLeft, ArrowUpRight, Code2, LayoutTemplate } from "lucide-react";

import { templates } from "../templates/registry";
import { templateSnippets } from "../templates/snippets";

const categoryTone = {
  Dashboard: "info",
  Forms: "primary",
  Application: "success",
  Marketing: "warning",
  Commerce: "neutral",
} as const;

export default function TemplateDetailPage() {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const template = templates.find((item) => item.id === templateId);

  if (!template) {
    return (
      <EmptyState
        title="Template not found"
        description="The template you are looking for does not exist or has moved."
        icon={<LayoutTemplate className="h-5 w-5" />}
        action={<Button onClick={() => navigate("/templates")}>Back to templates</Button>}
      />
    );
  }

  const Preview = template.preview;
  const code = templateSnippets[template.id] ?? "";
  const related = [
    ...templates.filter((item) => item.category === template.category && item.id !== template.id),
    ...templates.filter((item) => item.category !== template.category),
  ].slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          size="sm"
          appearance="outlined"
          variant="secondary"
          onClick={() => navigate("/templates")}
        >
          <span className="inline-flex items-center gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            All templates
          </span>
        </Button>
        <Badge variant={categoryTone[template.category]} size="sm">
          {template.category} template
        </Badge>
      </div>

      <header className="space-y-2">
        <h1 className="text-2xl font-medium tracking-tight text-fg sm:text-3xl">
          {template.name}
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-fg-muted">{template.description}</p>
      </header>

      <Panel
        title="Live preview"
        description="Rendered with NitroUI components and the current theme."
      >
        <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-canvas p-4 sm:p-6">
          <Preview />
        </div>
      </Panel>

      <Panel
        title="Code"
        description="Starter code for this layout. Copy it into your project and wire up your own data."
        actions={
          <Badge variant="neutral" size="sm">
            <span className="inline-flex items-center gap-1">
              <Code2 className="h-3 w-3" />
              tsx
            </span>
          </Badge>
        }
      >
        <CodeSnippet
          language="tsx"
          code={code}
          className="max-h-[32rem] overflow-y-auto"
        />
      </Panel>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
        <Panel title="Details" description="Where this template fits.">
          <KeyValueList
            items={[
              { key: "Category", value: template.category },
              { key: "Tags", value: template.tags.join(", ") },
              { key: "Components", value: template.components.join(", ") },
            ]}
          />
        </Panel>

        <Panel title="Built with" description="NitroUI components used in this template.">
          <div className="flex flex-wrap gap-2">
            {template.components.map((component) => (
              <Badge key={component} variant="neutral" size="sm">
                {component}
              </Badge>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="More templates" description="Keep exploring other layouts.">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-3">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/templates/${item.id}`)}
              className="flex items-center justify-between gap-3 rounded-xl border border-line bg-inset px-3 py-2.5 text-left transition-colors hover:border-line-strong hover:text-fg"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-fg">{item.name}</span>
                <span className="block truncate text-xs text-fg-subtle">{item.category}</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg-subtle" />
            </button>
          ))}
        </div>
      </Panel>
    </div>
  );
}
