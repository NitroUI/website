import React, { useState } from "react";
import { ScrollRestoration, useNavigate } from "react-router-dom";
import {
  Accordion,
  Alert,
  Badge,
  Banner,
  Button,
  Checkbox,
  CodeSnippet,
  DataTable,
  DatePicker,
  Footer,
  Input,
  Kbd,
  KbdGroup,
  Navbar,
  NumberTicker,
  Panel,
  ProgressBar,
  Radio,
  RadioGroup,
  SegmentedControl,
  Skeleton,
  Slider,
  StatusDot,
  Stepper,
  Switch,
  Tabs,
  ThemeToggle,
  ToastProvider,
  useToast,
} from "@nitrobrain/ui";
import {
  ArrowRight,
  Bell,
  Blocks,
  Github,
  Keyboard,
  Layers,
  LayoutGrid,
  Moon,
  Sparkles,
  SquareMousePointer,
  Table2,
  Type,
  Zap,
} from "lucide-react";
import { showcaseCategories } from "../config/categories";
import { GITHUB_URL, INSTALL_COMMAND, componentCount } from "../config/site";

const BACKGROUND =
  "min-h-screen bg-canvas bg-[radial-gradient(60%_40%_at_20%_0%,rgb(var(--nb-help)/calc(0.08*var(--nb-glow))),transparent),radial-gradient(50%_35%_at_85%_0%,rgb(var(--nb-info)/calc(0.07*var(--nb-glow))),transparent)] text-fg";

const tileClass =
  "flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-inset px-3 py-2 text-left text-sm text-fg-soft shadow-highlight transition-colors hover:border-line-strong hover:text-fg";

const iconBoxClass =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-muted";

const navItems = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components/button" },
];

const usageCode = `import { Button, ToastProvider } from "@nitrobrain/ui";

export default function App() {
  return (
    <ToastProvider>
      <Button variant="primary">Ship it</Button>
    </ToastProvider>
  );
}`;

const features = [
  {
    icon: <Layers className="h-4 w-4" />,
    title: `${componentCount} components`,
    description: "Layout, navigation, inputs, feedback and data display, ready to compose.",
  },
  {
    icon: <Moon className="h-4 w-4" />,
    title: "Themeable by tokens",
    description: "Dark, white and accent themes driven by CSS variables. Switch at runtime.",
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
  { id: 1, name: "DataTable", status: "New", downloads: 1840 },
  { id: 2, name: "DatePicker", status: "New", downloads: 1520 },
  { id: 3, name: "Combobox", status: "New", downloads: 1210 },
  { id: 4, name: "Sidebar", status: "Updated", downloads: 980 },
  { id: 5, name: "BottomNavbar", status: "Updated", downloads: 760 },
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
      "Colors are CSS variables. Use the ThemeToggle component or set data-theme on the root element to switch between dark, white and accent themes.",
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
      <p className="ui-caption text-fg-subtle">{eyebrow}</p>
      <h2 className="text-2xl font-medium tracking-tight text-fg">{title}</h2>
      <p className="max-w-2xl text-sm leading-6 text-fg-muted">{description}</p>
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
  const [period, setPeriod] = useState("week");
  const [enabled, setEnabled] = useState(true);
  const [level, setLevel] = useState<number | [number, number]>(64);

  return (
    <div className={BACKGROUND}>
      <Navbar
        sticky
        surface="glass"
        logo={
          <span className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-fg">
            <Sparkles className="h-4 w-4" />
            NitroUI
          </span>
        }
        items={navItems}
        activeItemId="home"
        onItemClick={(item) => navigate(item.href)}
        endSlot={
          <div className="flex items-center gap-2">
            <ThemeToggle size="md" />
            <Button size="md" appearance="outlined" variant="primary" onClick={() => window.open(GITHUB_URL, "_blank", "noopener")}>
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" />
                GitHub
              </span>
            </Button>
          </div>
        }
      />

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-6 lg:px-6">
        <section className="ui-surface overflow-hidden p-6 xl:p-8">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
            <div className="space-y-5">
              <div className="ui-caption inline-flex items-center gap-2 rounded-full border border-line-strong bg-overlay/[0.03] px-3 py-1 text-fg-muted">
                <Zap className="h-3.5 w-3.5" />
                {componentCount} components · dark and light themes
              </div>
              <h1 className="max-w-2xl text-4xl font-medium tracking-tighter text-fg sm:text-6xl">
                Build calm, polished interfaces faster.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-fg-muted">
                NitroUI is a React component library with a quiet, token-driven design system.
                Drop in navigation, forms, tables and feedback patterns that already look right in
                every theme.
              </p>

              <div className="flex flex-wrap items-center gap-3">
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

              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="primary">React 19</Badge>
                <Badge variant="info">TypeScript</Badge>
                <Badge variant="success">Tailwind tokens</Badge>
                <Badge variant="warning">MIT</Badge>
              </div>
            </div>

            <Panel title="Live preview" description="Every control here is a NitroUI component.">
              <div className="space-y-5">
                <div>
                  <StatusDot variant="online" label="All systems ready" />
                </div>
                <div>
                  <SegmentedControl
                    items={[
                      { id: "day", label: "Day" },
                      { id: "week", label: "Week" },
                      { id: "month", label: "Month" },
                    ]}
                    value={period}
                    onChange={setPeriod}
                  />
                </div>
                <div>
                  <Switch label="Notifications" checked={enabled} onChange={setEnabled} />
                </div>
                <Slider label="Volume" value={level} onChange={setLevel} formatValue={(v) => `${v}%`} />
                <ProgressBar value={enabled ? 84 : 36} variant={enabled ? "success" : "warning"} />
                <div className="flex items-center gap-2 text-sm text-fg-muted">
                  Search anywhere
                  <KbdGroup separator="+">
                    <Kbd keys="cmd" size="xs" />
                    <Kbd size="xs">K</Kbd>
                  </KbdGroup>
                </div>
              </div>
            </Panel>
          </div>
        </section>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-3">
          <NumberTicker value={componentCount} label="Components" />
          <NumberTicker value={showcaseCategories.length} label="Categories" />
          <NumberTicker value={3} label="Built-in themes" />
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
                  <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 md:grid-cols-3">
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
            eyebrow="Why NitroUI"
            title="Designed to stay out of your way"
            description="Sensible defaults, consistent tokens and components that compose."
          />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Panel key={feature.title} title={feature.title} description={feature.description}>
                <div className={iconBoxClass}>{feature.icon}</div>
              </Panel>
            ))}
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
      </main>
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
