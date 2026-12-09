import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  EmptyState,
  Input,
  SegmentedControl,
} from "@nitrobrain/ui";
import { Code2, Search } from "lucide-react";

import { templateCategories, type TemplateCategory } from "../templates/catalog";
import { templates, type TemplateDefinition } from "../templates/registry";

const categoryTone: Record<TemplateCategory, React.ComponentProps<typeof Badge>["variant"]> = {
  Dashboard: "info",
  Forms: "primary",
  Application: "success",
  Marketing: "warning",
  Commerce: "neutral",
};

const categoryFilters = [
  { id: "all", label: "All" },
  ...templateCategories.map((category) => ({
    id: category.toLowerCase(),
    label: category,
  })),
];

function TemplateCard({
  template,
  onOpen,
}: {
  template: TemplateDefinition;
  onOpen: () => void;
}) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-surface p-4 shadow-highlight transition-colors hover:border-line-strong">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-medium tracking-tight text-fg">{template.name}</h3>
        <Badge variant={categoryTone[template.category]} size="sm" className="shrink-0">
          {template.category}
        </Badge>
      </div>
      <p className="mt-2 text-xs leading-5 text-fg-muted">{template.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3 pt-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-fg-subtle">
          <Code2 className="h-3.5 w-3.5" />
          Code included
        </span>
        <Button size="sm" onClick={onOpen}>
          Open template
        </Button>
      </div>
    </article>
  );
}

export default function TemplatesPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTemplates = useMemo(() => {
    const term = query.trim().toLowerCase();
    return templates.filter((template) => {
      const matchesCategory = filter === "all" || template.category.toLowerCase() === filter;
      if (!matchesCategory) return false;
      if (!term) return true;
      return [template.name, template.description, template.category, ...template.tags, ...template.components]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [filter, query]);

  const resetFilters = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-medium tracking-tight text-fg sm:text-3xl">Templates</h1>
          <Badge variant="neutral" size="sm">
            {templates.length} layouts
          </Badge>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-fg-muted">
          Ready-to-use layouts built from NitroUI components. Open any template to see a live
          preview and the code.
        </p>
      </header>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search templates or components..."
            clearable
            className="w-full sm:max-w-sm"
          />
          <div className="min-w-0 max-w-full overflow-x-auto">
            <SegmentedControl
              items={categoryFilters}
              value={filter}
              onChange={setFilter}
              className="w-max flex-nowrap"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-fg-muted">
            Showing <span className="font-medium text-fg">{filteredTemplates.length}</span> of{" "}
            {templates.length} templates
            {query.trim() && (
              <>
                {" "}
                for <span className="font-medium text-fg">“{query.trim()}”</span>
              </>
            )}
          </p>
          {(query.trim() || filter !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-primary hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onOpen={() => navigate(`/templates/${template.id}`)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No templates match your filters"
            description="Try a different keyword or reset the category to see all templates."
            icon={<Search className="h-5 w-5" />}
            action={
              <Button size="sm" onClick={resetFilters}>
                Reset filters
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
