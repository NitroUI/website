import React from "react";
import { Badge, Panel } from "@nitrobrain/ui";

import { cx } from "./utils";

type BadgeVariant = React.ComponentProps<typeof Badge>["variant"];

export interface TemplatePreviewProps {
  compact?: boolean;
}

export function PreviewHeading({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h3 className="text-sm font-medium tracking-tight text-fg">{title}</h3>
        {description && <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function PreviewPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Panel>
      <div className={className}>{children}</div>
    </Panel>
  );
}

export function StatTile({
  label,
  value,
  delta,
  tone = "success",
}: {
  label: string;
  value: string;
  delta: string;
  tone?: BadgeVariant;
}) {
  return (
    <Panel>
      <p className="text-[10px] uppercase tracking-[0.08em] text-fg-subtle">{label}</p>
      <p className="mt-1 text-lg font-medium tracking-tight text-fg">{value}</p>
      <Badge variant={tone} size="sm" className="mt-2">
        {delta}
      </Badge>
    </Panel>
  );
}

const chartValues = [46, 62, 51, 77, 65, 90, 72];
const chartLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function MiniBarChart({ compact = false }: { compact?: boolean }) {
  const values = compact ? chartValues.slice(2) : chartValues;
  const labels = compact ? chartLabels.slice(2) : chartLabels;

  return (
    <div className="space-y-2">
      <div className="relative h-24">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3].map((line) => (
            <div key={line} className="border-t border-line/60" />
          ))}
        </div>
        <div className="relative flex h-full items-end gap-1.5">
          {values.map((value, index) => (
            <div key={labels[index]} className="flex h-full flex-1 items-end">
              <div
                className={cx(
                  "w-full rounded-t-md transition-colors",
                  index === values.length - 2 ? "bg-primary" : "bg-primary/35"
                )}
                style={{ height: `${value}%` }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-1.5">
        {labels.map((label) => (
          <span key={label} className="flex-1 text-center text-[9px] text-fg-subtle">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function EmptyPreviewState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-line px-4 py-6 text-center">
      <p className="text-sm font-medium text-fg">{title}</p>
      <p className="mt-1 text-[11px] leading-4 text-fg-muted">{description}</p>
    </div>
  );
}
