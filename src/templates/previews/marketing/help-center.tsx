import { Accordion, Button, Input, Panel } from "@nitrobrain/ui";
import { ArrowRight, BookOpen, CreditCard, Rocket, Search, ShieldCheck } from "lucide-react";
import { clsx as cx } from "clsx";

export interface HelpCenterPreviewProps {
  compact?: boolean;
}

const helpCategories = [
  {
    id: "start",
    title: "Getting started",
    description: "Install, theme and render your first component.",
    icon: <Rocket className="h-4 w-4" />,
    articles: 12,
  },
  {
    id: "components",
    title: "Components",
    description: "Props, patterns and composition examples.",
    icon: <BookOpen className="h-4 w-4" />,
    articles: 46,
  },
  {
    id: "billing",
    title: "Billing",
    description: "Plans, invoices and payment methods.",
    icon: <CreditCard className="h-4 w-4" />,
    articles: 8,
  },
  {
    id: "security",
    title: "Security",
    description: "Accounts, SSO and workspace access.",
    icon: <ShieldCheck className="h-4 w-4" />,
    articles: 6,
  },
];

const popularArticles = [
  "Install NitroUI in a Vite project",
  "Switch themes at runtime",
  "Override semantic tokens",
  "Compose a dashboard with Panel",
];

const helpFaq = [
  {
    id: "faq1",
    header: "Do I need Tailwind to use NitroUI?",
    content: "No. The package ships compiled styles and injects them on import.",
  },
  {
    id: "faq2",
    header: "Can I use my own brand colors?",
    content: "Yes. Override the semantic CSS variables under your own data-theme selector.",
  },
];

export function HelpCenterPreview({ compact = false }: HelpCenterPreviewProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-2 rounded-xl border border-line bg-surface p-4 text-center">
        <h3 className="text-base font-medium tracking-tight text-fg">How can we help?</h3>
        <p className="text-[11px] leading-4 text-fg-muted">
          Search the knowledge base or browse by topic.
        </p>
        <div className="mx-auto max-w-md">
          <Input type="search" placeholder="Search help articles..." clearable />
        </div>
      </div>

      <div className={cx("grid gap-2", compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4")}>
        {helpCategories.map((category) => (
          <div key={category.id} className="space-y-1.5 rounded-xl border border-line bg-surface p-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-inset text-fg-muted">
              {category.icon}
            </span>
            <p className="text-[11px] font-medium text-fg">{category.title}</p>
            {!compact && (
              <p className="text-[10px] leading-4 text-fg-muted">{category.description}</p>
            )}
            <p className="text-[10px] text-fg-subtle">{category.articles} articles</p>
          </div>
        ))}
      </div>

      <div className={cx("grid gap-2", compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2")}>
        <Panel className="[&>div:last-child]:space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-fg">Popular articles</p>
            <span className="text-[10px] text-fg-subtle">Updated weekly</span>
          </div>
          <div className="divide-y divide-line">
            {popularArticles.map((article) => (
              <button
                key={article}
                type="button"
                className="flex w-full items-center justify-between gap-2 py-1.5 text-left text-[11px] text-fg-soft transition-colors hover:text-fg"
              >
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Search className="h-3 w-3 shrink-0 text-fg-subtle" />
                  <span className="truncate">{article}</span>
                </span>
                <ArrowRight className="h-3 w-3 shrink-0 text-fg-subtle" />
              </button>
            ))}
          </div>
        </Panel>

        {!compact && (
          <div className="space-y-2">
            <Panel className="[&>div:last-child]:space-y-4">
              <p className="text-[11px] font-medium text-fg">Still need help?</p>
              <p className="text-[10px] leading-4 text-fg-muted">
                Our team replies within one business day.
              </p>
              <Button size="sm" fullWidth>
                Contact support
              </Button>
            </Panel>
            <Accordion items={helpFaq} defaultOpenIds={["faq1"]} />
          </div>
        )}
      </div>
    </div>
  );
}
