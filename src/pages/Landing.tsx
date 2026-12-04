import React, { useState } from "react";
import { ScrollRestoration, useNavigate } from "react-router-dom";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Banner,
  Breadcrumbs,
  Button,
  Checkbox,
  Chip,
  CodeSnippet,
  DataTable,
  DatePicker,
  Footer,
  Input,
  KeyValueList,
  Modal,
  Navbar,
  NumberTicker,
  Pagination,
  Panel,
  ProgressBar,
  Radio,
  RadioGroup,
  Skeleton,
  StatusDot,
  Stepper,
  Tabs,
  THEMES,
  THEME_META,
  ThemeToggle,
  Timeline,
  ToastProvider,
  Tooltip,
  useTheme,
  useToast,
} from "@nitrobrain/ui";
import {
  ArrowRight,
  Bell,
  Blocks,
  Check,
  Github,
  Keyboard,
  Layers,
  LayoutGrid,
  Moon,
  Palette,
  Rocket,
  SquareMousePointer,
  Table2,
  Type,
  Zap,
} from "lucide-react";
import { showcaseCategories } from "../config/categories";
import { GITHUB_URL, INSTALL_COMMAND, componentCount } from "../config/site";

const BACKGROUND =
  "min-h-screen w-full bg-canvas bg-[radial-gradient(60%_40%_at_20%_0%,rgb(var(--nb-help)/calc(0.08*var(--nb-glow))),transparent),radial-gradient(50%_35%_at_85%_0%,rgb(var(--nb-info)/calc(0.07*var(--nb-glow))),transparent)] text-[var(--nb-canvas-fg,var(--nb-fg))]";

const tileClass =
  "flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-inset px-3 py-2 text-left text-sm text-fg-soft shadow-highlight transition-colors hover:border-line-strong hover:text-fg";

const iconBoxClass =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-muted";

const navItems = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "templates", label: "Templates", href: "/templates" },
];

const usageCode = `import { Button, ToastProvider } from "@nitrobrain/ui";

export default function App() {
  return (
    <ToastProvider>
      <Button variant="primary">Ship it</Button>
    </ToastProvider>
  );
}`;

const tokenOverrideCode = `:root[data-theme="custom"] {
  --nb-canvas: #0b0f17;
  --nb-surface: #131a26;
  --nb-primary: #38bdf8;
  --nb-primary-fg: #0b0f17;
  --nb-line: #1f2b3d;
  --nb-fg: #f1f5f9;
}`;

const features = [
  {
    icon: <Layers className="h-4 w-4" />,
    title: `${componentCount} components`,
    description: "Layout, navigation, inputs, feedback and data display, ready to compose.",
  },
  {
    icon: <Moon className="h-4 w-4" />,
    title: `${THEMES.length} built-in themes`,
    description: "Dark, light and curated accent themes driven by CSS variables. Switch at runtime.",
  },
  {
    icon: <Zap className="h-4 w-4" />,
    title: "Zero CSS setup",
    description: "Styles are injected on import. One package install is all it takes.",
  },
  {
    icon: <Type className="h-4 w-4" />,
    title: "Fully typed",
    description: "Every prop is typed, so your editor documents the API as you write.",
  },
  {
    icon: <Keyboard className="h-4 w-4" />,
    title: "Keyboard friendly",
    description: "Focus rings, escape to close and arrow-key navigation where it matters.",
  },
  {
    icon: <Blocks className="h-4 w-4" />,
    title: "Composable",
    description: "Slots and render props let you extend components without forking them.",
  },
];

const categoryIcons = [LayoutGrid, Layers, SquareMousePointer, Bell, Table2];

type ReleaseRow = { id: number; name: string; status: string; downloads: number };
const releaseRows: ReleaseRow[] = [
  { id: 1, name: "NotFound", status: "New", downloads: 2140 },
  { id: 2, name: "DataTable", status: "New", downloads: 1840 },
  { id: 3, name: "DatePicker", status: "New", downloads: 1520 },
  { id: 4, name: "Combobox", status: "New", downloads: 1210 },
  { id: 5, name: "Sidebar", status: "Updated", downloads: 980 },
];

const faqItems = [
  {
    id: "styles",
    header: "Do I need to configure Tailwind?",
    content:
      "No. NitroUI ships its compiled styles and injects them when you import the package, so it works in any React project.",
  },
  {
    id: "themes",
    header: "How does theming work?",
    content:
      "Colors are CSS variables. Use the ThemeToggle component, useTheme hook, or set data-theme on the root element to switch between all built-in themes.",
  },
  {
    id: "react",
    header: "Which React versions are supported?",
    content: "React 16.8 and newer, including React 19.",
  },
  {
    id: "license",
    header: "Can I use it commercially?",
    content: "Yes. NitroUI is MIT licensed.",
  },
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="space-y-3">
      <p className="ui-caption text-[var(--nb-canvas-fg-muted,var(--nb-fg-subtle))]">{eyebrow}</p>
      <h2 className="text-2xl font-medium tracking-tight text-[var(--nb-canvas-fg,var(--nb-fg))] sm:text-3xl">{title}</h2>
      <p className="max-w-3xl text-sm leading-6 text-[var(--nb-canvas-fg-soft,var(--nb-fg-muted))]">{description}</p>
    </div>
  );
}

function FormsDemo() {
  const [email, setEmail] = useState("ada@nitrobrain.dev");
  const [plan, setPlan] = useState("pro");
  const [agree, setAgree] = useState(true);
  const [date, setDate] = useState<Date | null | [Date | null, Date | null]>(new Date());

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Input label="Email" value={email} onChange={(event) => setEmail(event.target.value)} clearable />
        <DatePicker label="Start date" value={date} onChange={setDate} clearable />
        <Checkbox label="Send me product updates" checked={agree} onChange={setAgree} />
      </div>
      <RadioGroup name="landing-plan" label="Plan" value={plan} onChange={setPlan}>
        <Radio value="starter" label="Starter" description="For side projects" />
        <Radio value="pro" label="Pro" description="For growing teams" />
        <Radio value="enterprise" label="Enterprise" description="Custom support" />
      </RadioGroup>
    </div>
  );
}

function FeedbackDemo() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-4">
      <Alert variant="info" title="Heads up">
        Alerts, banners and toasts share the same tone tokens.
      </Alert>
      <ProgressBar value={loading ? 35 : 100} variant={loading ? "warning" : "success"} />
      {loading ? (
        <div className="space-y-3">
          <Skeleton />
          <Skeleton variant="block" />
        </div>
      ) : (
        <StatusDot variant="online" label="Content loaded" />
      )}
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => toast({ title: "Saved", description: "Your changes are live.", variant: "success" })}>
          Show toast
        </Button>
        <Button appearance="outlined" variant="primary" onClick={() => setLoading((value) => !value)}>
          {loading ? "Finish loading" : "Simulate loading"}
        </Button>
      </div>
    </div>
  );
}

function DataDemo() {
  return (
    <DataTable<ReleaseRow>
      rowKey="id"
      data={releaseRows}
      columns={[
        { key: "name", header: "Component", sortable: true },
        {
          key: "status",
          header: "Status",
          render: (value) => <Badge variant={value === "New" ? "info" : "success"}>{String(value)}</Badge>,
        },
        { key: "downloads", header: "Downloads", sortable: true, align: "right" },
      ]}
      searchable
      compact
    />
  );
}

function LandingContent() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [page, setPage] = useState(2);
  const [tags, setTags] = useState(["Design System", "React 19", "TypeScript", "CSS Tokens"]);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className={BACKGROUND}>
      <div className="sticky top-4 z-40 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Navbar
          surface="glass"
          rounded="2xl"
          logo={
            <span className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-fg">
              <Rocket className="h-4 w-4" />
              NitroUI
            </span>
          }
          items={navItems}
          activeItemId="home"
          onItemClick={(item) => navigate(item.href)}
          endSlot={
            <div className="flex items-center gap-2">
              <ThemeToggle mode="dropdown" size="lg" />
              <Button size="md" appearance="outlined" variant="primary" onClick={() => window.open(GITHUB_URL, "_blank", "noopener")}>
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
              </Button>
            </div>
          }
        />
      </div>

      <main className="w-full">
        <section className="relative flex min-h-[calc(100vh-72px)] w-full items-center py-16 lg:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-7">
              <div className="ui-caption inline-flex items-center gap-2 rounded-full border border-line-strong bg-overlay/[0.03] px-3 py-1 text-[var(--nb-canvas-fg-muted,var(--nb-fg-muted))]">
                {componentCount} components · {THEMES.length} built-in themes
              </div>
              <h1 className="text-5xl font-medium tracking-tighter text-[var(--nb-canvas-fg,var(--nb-fg))] sm:text-7xl lg:text-8xl">
                Build calm, polished interfaces faster.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--nb-canvas-fg-soft,var(--nb-fg-muted))] sm:text-xl sm:leading-8">
                NitroUI is a React component library with a quiet, token-driven design system.
                Drop in navigation, forms, tables and feedback patterns that already look right in
                every theme.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button size="lg" onClick={() => navigate("/docs")}>
                  <span className="inline-flex items-center gap-2">
                    Get started
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
                <Button size="lg" appearance="outlined" variant="primary" onClick={() => navigate("/components/button")}>
                  Browse components
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Badge variant="primary">React 19</Badge>
                <Badge variant="info">TypeScript</Badge>
                <Badge variant="success">Tailwind tokens</Badge>
                <Badge variant="warning">MIT</Badge>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 pb-16 sm:px-6 lg:px-8">

        <section className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NumberTicker value={componentCount} label="Components" />
          <NumberTicker value={showcaseCategories.length} label="Categories" />
          <NumberTicker value={THEMES.length} label="Built-in themes" />
          <NumberTicker value={100} suffix="%" label="TypeScript coverage" />
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Themes"
            title="Switch themes in one click"
            description="Every surface, border, and semantic tone adapts automatically via CSS variables. Pick any theme below to preview it live across the entire page."
          />
          <Panel
            title="Built-in theme gallery"
            description={`Currently active: ${THEME_META[theme].label} (${THEME_META[theme].scheme} scheme).`}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {THEMES.map((id) => {
                const meta = THEME_META[id];
                const isActive = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? "border-primary bg-overlay/[0.06] text-fg"
                        : "border-line bg-inset text-fg-soft hover:border-line-strong hover:text-fg"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-line-strong"
                        style={{ backgroundColor: meta.swatch }}
                      />
                      <span className="truncate text-sm font-medium">{meta.label}</span>
                    </span>
                    {isActive ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                    ) : (
                      <Palette className="h-3.5 w-3.5 shrink-0 text-fg-faint" />
                    )}
                  </button>
                );
              })}
            </div>
          </Panel>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Library"
            title="Everything a product surface needs"
            description="Browse by category. Every component has a live playground, a props reference and copy-ready code."
          />
          <Panel title="Component catalog" description={`${componentCount} components across ${showcaseCategories.length} categories.`}>
            <Tabs
              className="max-w-full"
              variant="primary"
              items={showcaseCategories.map((category, index) => ({
                id: category.title,
                label: category.title,
                icon: categoryIcons[index % categoryIcons.length],
                content: (
                  <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {category.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={tileClass}
                        onClick={() => navigate(`/components/${item.id}`)}
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-fg-subtle" />
                      </button>
                    ))}
                  </div>
                ),
              }))}
            />
          </Panel>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Playground"
            title="Try it before you install it"
            description="These demos are live. Type, toggle, sort and trigger toasts right here."
          />
          <Panel title="Interactive demos" description="Forms, feedback and data patterns.">
            <Tabs
              className="max-w-full"
              variant="primary"
              items={[
                { id: "forms", label: "Forms", icon: SquareMousePointer, content: <FormsDemo /> },
                { id: "feedback", label: "Feedback", icon: Bell, content: <FeedbackDemo /> },
                { id: "data", label: "Data", icon: Table2, content: <DataDemo /> },
              ]}
            />
          </Panel>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Composition"
            title="Built for real application workflows"
            description="Combine navigation, metadata, timelines, and overlays cleanly without fighting styles."
          />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
            <Panel title="Navigation & Identity" description="Breadcrumbs, pagination, avatars, and removable chips.">
              <div className="space-y-5">
                <Breadcrumbs
                  items={[
                    { label: "Workspace", href: "#workspace" },
                    { label: "Design", href: "#design" },
                    { label: "Tokens" },
                  ]}
                />
                <div className="flex items-center gap-3">
                  <Avatar name="Ada Lovelace" size="md" />
                  <Avatar name="Alan Turing" size="md" />
                  <Avatar name="Grace Hopper" size="md" />
                  <span className="text-xs text-fg-muted">3 active maintainers</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      onRemove={() => setTags((prev) => prev.filter((item) => item !== tag))}
                    />
                  ))}
                  {tags.length === 0 && (
                    <Button size="sm" appearance="outlined" onClick={() => setTags(["Design System", "React 19"])}>
                      Reset tags
                    </Button>
                  )}
                </div>
                <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
              </div>
            </Panel>

            <Panel title="Release Timeline" description="Track deployments and milestones.">
              <Timeline
                items={[
                  {
                    id: "v1-2",
                    title: "15 themes & NotFound page",
                    description: "Added curated color palettes and customizable 404 screen.",
                    timestamp: "Today",
                  },
                  {
                    id: "v1-1",
                    title: "DataTable & DatePicker",
                    description: "Sortable columns, search filtering, and calendar range selection.",
                    timestamp: "Last week",
                  },
                  {
                    id: "v1-0",
                    title: "Initial NitroUI release",
                    description: "Core primitives, tokens, and accessible keyboard navigation.",
                    timestamp: "v1.0.0",
                  },
                ]}
              />
            </Panel>

            <Panel title="Overlays & Disclosure" description="Modals and tooltips that respect focus and escape keys.">
              <div className="space-y-5">
                <KeyValueList
                  items={[
                    { key: "Package", value: "@nitrobrain/ui" },
                    { key: "License", value: "MIT" },
                    { key: "Styling", value: "CSS Variables + Tailwind" },
                  ]}
                />
                <div className="flex flex-wrap items-center gap-3">
                  <Button onClick={() => setModalOpen(true)}>Open modal</Button>
                  <Tooltip content="Press Esc or click outside to dismiss overlays.">
                    <Button appearance="outlined" variant="secondary">Hover for tip</Button>
                  </Tooltip>
                </div>
              </div>
            </Panel>
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Why NitroUI"
            title="Designed to stay out of your way"
            description="Sensible defaults, consistent tokens and components that compose."
          />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Panel key={feature.title} title={feature.title} description={feature.description}>
                <div className={iconBoxClass}>{feature.icon}</div>
              </Panel>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Design Tokens"
            title="Customize with plain CSS variables"
            description="Override any semantic token under a custom data-theme selector without rebuilding the library."
          />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
            <Panel title="Core semantic tokens" description="Shared across all components and surfaces.">
              <KeyValueList
                items={[
                  { key: "--nb-canvas", value: "Page background canvas" },
                  { key: "--nb-surface", value: "Card, panel, and sidebar surfaces" },
                  { key: "--nb-inset", value: "Input and nested control wells" },
                  { key: "--nb-primary", value: "Primary brand action and focus accent" },
                  { key: "--nb-line", value: "Subtle 1px structural borders" },
                ]}
              />
            </Panel>
            <Panel title="Custom theme example" description="Define your own theme in a few lines of CSS.">
              <CodeSnippet language="css" code={tokenOverrideCode} />
            </Panel>
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Getting started"
            title="Up and running in a minute"
            description="Install the package, import a component, ship."
          />
          <Stepper
            items={[
              { id: "install", label: "Install" },
              { id: "import", label: "Import" },
              { id: "ship", label: "Ship" },
            ]}
            activeStep={1}
          />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
            <Panel title="1. Install" description="Add NitroUI to any React project.">
              <CodeSnippet language="bash" showLineNumbers={false} code={INSTALL_COMMAND} />
            </Panel>
            <Panel title="2. Import and render" description="Styles come with the import.">
              <CodeSnippet language="tsx" code={usageCode} />
            </Panel>
          </div>
        </section>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            description="Anything else? Open an issue on GitHub."
          />
          <Accordion items={faqItems} defaultOpenIds={["styles"]} />
        </section>

        <Banner
          title="Ready to build?"
          description={`Explore all ${componentCount} components with live examples and props references.`}
          variant="info"
          action={
            <Button size="sm" onClick={() => navigate("/docs")}>
              Open the docs
            </Button>
          }
        />

        <Footer
          variant="bordered"
          brand="NitroUI"
          description="A modern minimal React component library."
          sections={[
            {
              title: "Docs",
              links: [
                { label: "Overview", href: "/docs" },
                { label: "Components", href: "/components/button" },
              ],
            },
            {
              title: "Project",
              links: [
                { label: "GitHub", href: GITHUB_URL, external: true },
                { label: "License", href: `${GITHUB_URL}/blob/main/LICENSE`, external: true },
              ],
            },
          ]}
          socials={[{ label: "GitHub", href: GITHUB_URL, icon: <Github className="h-4 w-4" /> }]}
          copyright="© 2026 NitroUI. All rights reserved."
        />
        </div>
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="NitroUI Modal"
        footer={
          <div className="flex justify-end gap-2">
            <Button appearance="outlined" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Confirm</Button>
          </div>
        }
      >
        <p className="text-sm text-fg-muted">
          Modals trap focus, close on Escape, and inherit your active NitroUI theme tokens automatically.
        </p>
      </Modal>

      <ScrollRestoration />
    </div>
  );
}

export default function LandingPage() {
  return (
    <ToastProvider position="bottom-right">
      <LandingContent />
    </ToastProvider>
  );
}
