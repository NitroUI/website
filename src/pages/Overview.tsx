import React, { useState } from "react";
import {
  CodeSnippet,
  Accordion,
  Alert,
  Avatar,
  Badge,
  Banner,
  Breadcrumbs,
  Button,
  Card,
  Carousel,
  Chip,
  Divider,
  Drawer,
  EmptyState,
  IconButton,
  Input,
  KeyValueList,
  ListGroup,
  Modal,
  Navbar,
  BottomNavbar,
  NumberTicker,
  Pagination,
  Panel,
  ProgressBar,
  SegmentedControl,
  Select,
  SimpleTable,
  Skeleton,
  SpeedDial,
  StatusDot,
  Stepper,
  Switch,
  Tabs,
  Timeline,
  Tooltip
} from "@nitrobrain/ui";
import {
  ArrowRight,
  BarChart3,
  Check,
  Download,
  FileText,
  Home,
  Lightbulb,
  Mail,
  Plus,
  Play,
  Trash2,
  Zap
} from "lucide-react";


const timelineItems = [
  {
    id: "init",
    title: "Initialize the app shell",
    timestamp: "09:00",
    description: "Navbar, sidebar, and hero section establish the layout.",
  },
  {
    id: "controls",
    title: "Wire controlled inputs",
    timestamp: "09:30",
    description: "Inputs, switches, segmented controls, pagination, and modal state all live here.",
  },
  {
    id: "ship",
    title: "Render the full showcase",
    timestamp: "10:00",
    description: "Every exported component is visible in one long page.",
  },
];

export default function OverviewPage() {
  const [searchValue, setSearchValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("nitro-ui");
  const [textValue, setTextValue] = useState("Ship polished UI faster");
  const [activeSegment, setActiveSegment] = useState("week");
  const [switchOn, setSwitchOn] = useState(true);
  const [currentPage, setCurrentPage] = useState(2);
  const [activeStep, setActiveStep] = useState(1);
  const [activeListItem, setActiveListItem] = useState("alpha");
  const [activeRoute, setActiveRoute] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);
  const [tagValues, setTagValues] = useState(["Design", "Motion", "Systems"]);
  const [latestAction, setLatestAction] = useState("No quick action used yet");

  const handleRemoveTag = (label: string) => {
    setTagValues((current) => current.filter((tag) => tag !== label));
  };

  const tableColumns: Array<{
    key: "name" | "status" | "variant" | "notes";
    header: string;
  }> = [
      { key: "name", header: "Component" },
      { key: "status", header: "Status" },
      { key: "variant", header: "Variant" },
      { key: "notes", header: "Notes" },
    ];

  const tableRows = [
    {
      id: "button",
      name: "Button",
      status: "Ready",
      variant: "Primary",
      notes: "Filled and outlined",
    },
    { id: "tabs", name: "Tabs", status: "Ready", variant: "Primary", notes: "Vertical nav rail" },
    { id: "modal", name: "Modal", status: "Ready", variant: "Controlled", notes: "Escape closes" },
  ];

  const cards = [
    <Card
      key="card-1"
      title="Launch checklist"
      description="Everything you need to prepare your next release."
      buttonLabel="Open checklist"
      imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60"
    />,
    <Card
      key="card-2"
      title="Glass workspace"
      description="A translucent surface with subtle depth and backdrop blur."
      variant="glass"
      buttonLabel="Explore"
    />,
    <Card
      key="card-3"
      title="Release notes"
      description="Review the latest changes, improvements, and fixes."
      variant="outlined"
      orientation="horizontal"
      buttonLabel="Read notes"
    />,
    <Card
      key="card-4"
      title="Minimal documentation"
      description="A quiet card style designed for content-heavy interfaces."
      variant="minimal"
      buttonLabel="View docs"
    />,
    <Card
      key="card-5"
      title="Dark workspace"
      description="A high-contrast surface for focused actions and important content."
      variant="gradient"
      buttonLabel="Open workspace"
    />,
  ];

  const carouselSlides = [
    <div
      key="slide-1"
      className="grid gap-4 bg-elevated p-6 text-fg sm:grid-cols-[1.1fr_0.9fr] h-full"
    >
      <div>
        <p className="text-xs text-fg-subtle">Slide 01</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">A sharp card inside a carousel</h3>
        <p className="mt-3 max-w-md text-sm text-fg-subtle">
          Carousels are useful when the content is visual or sequential.
        </p>
      </div>
      <div className="rounded-2xl bg-inset p-4 backdrop-blur">
        <StatusDot variant="online" label="Live slide" />
        <ProgressBar value={68} variant="success" className="mt-4" />
      </div>
    </div>,
    <div key="slide-2" className="grid gap-4 bg-surface p-6 sm:grid-cols-[0.9fr_1.1fr] h-full">
      <Panel title="Carousel slide" description="The slide content can be any JSX.">
        <p className="text-sm text-fg-muted">
          This is intentionally simple so the motion stays the focus.
        </p>
      </Panel>
      <Alert variant="info" title="Tip">
        Keep the child content short and scannable.
      </Alert>
    </div>,
    <div key="slide-3" className="grid gap-4 bg-inset p-6 sm:grid-cols-[1fr_1fr]">
      <EmptyState
        title="No results"
        description="You can also place empty states inside a carousel item if the flow needs it."
        action={<Button size="sm">Try again</Button>}
      />
      <KeyValueList
        items={[
          { key: "Slides", value: 3 },
          { key: "Auto play", value: "Off" },
          { key: "Use case", value: "Feature demo" },
        ]}
      />
    </div>,
  ];

  return (
    <div className="space-y-6">
      <section className="ui-surface overflow-hidden p-6 xl:p-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-inset px-3 py-1 text-xs font-medium text-fg-muted">
              Complete component showcase
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
              A single page that calls every exported component.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-fg-muted">
              This demo is organized like a product surface: navigation on the left, controls in
              the middle, and responsive feedback patterns below. It exercises the full library
              without turning into a blank catalog.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="primary">Atlas mode</Badge>
              <Badge variant="info">Responsive</Badge>
              <Badge variant="success">Type-safe</Badge>
              <Badge variant="warning">Interactive</Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <NumberTicker value={18240} label="UI calls" prefix="+" />
              <NumberTicker value={96} label="Variants explored" suffix="%" />
              <NumberTicker value={24} label="Component groups" />
            </div>
          </div>

          <Panel title="Quick state" description="Live values that feed the showcase.">
            <div className="space-y-4">
              <StatusDot variant="online" label="Showcase active" />
              <Breadcrumbs
                items={[
                  { label: "Home", href: "#overview" },
                  { label: "Library", href: "#layout" },
                  { label: "Atlas" },
                ]}
              />
              <KeyValueList
                items={[
                  { key: "Search", value: searchValue || "None" },
                  { key: "Segment", value: activeSegment },
                  { key: "Switch", value: switchOn ? "Enabled" : "Disabled" },
                  { key: "Last action", value: latestAction },
                ]}
              />
            </div>
          </Panel>
        </div>
      </section>

      <section id="layout" className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <Panel
            title="Navigation systems"
            description="Navbar, breadcrumbs, sidebar, bottom bar, tabs, and segmented controls."
          >
            <div className="space-y-6">
              <SegmentedControl
                items={[
                  { id: "day", label: "Day" },
                  { id: "week", label: "Week" },
                  { id: "month", label: "Month" },
                ]}
                value={activeSegment}
                onChange={setActiveSegment}
              />

              <Tabs
                items={[
                  {
                    id: "summary",
                    label: "Summary",
                    icon: Zap,
                    content: (
                      <div className="space-y-3">
                        <p className="text-sm text-fg-muted">
                          Tabs can switch between any JSX content, not just text.
                        </p>
                        <ProgressBar value={72} variant="primary" />
                        <div className="flex flex-wrap gap-2">
                          <Chip label="Overview" />
                          <Chip label="Systems" />
                          <Chip label="Motion" />
                        </div>
                      </div>
                    ),
                  },
                  {
                    id: "metrics",
                    label: "Metrics",
                    icon: BarChart3,
                    content: (
                      <div className="space-y-3">
                        <KeyValueList
                          items={[
                            { key: "Render path", value: "Client" },
                            { key: "Latency", value: "12 ms" },
                            { key: "Coverage", value: "Full" },
                          ]}
                        />
                      </div>
                    ),
                  },
                  {
                    id: "notes",
                    label: "Notes",
                    icon: FileText,
                    content: <Timeline variant="compact" items={timelineItems} />,
                  },
                ]}
                variant="primary"
              />

              <CodeSnippet language="typescript" code="import {
  CodeSnippet, useState } from 'react';" />
            </div>
          </Panel>

          <Panel
            title="Navigation details"
            description="Breadcrumbs, route bar, bottom navigation, and pagination."
          >
            <div className="space-y-5">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "#overview" },
                  { label: "Library", href: "#layout" },
                  { label: "Navigation" },
                ]}
              />

              <Navbar
                floating={false}
                surface="muted"
                rounded="xl"
                items={[
                  { id: "home", label: "Home", href: "#overview" },
                  { id: "library", label: "Library", href: "#layout" },
                  { id: "atlas", label: "Atlas", href: "#inputs" },
                ]}
                activeItemId="library"
                logo={<span className="text-sm font-semibold tracking-tight text-fg">Atlas</span>}
                onItemClick={(item) => setLatestAction(`Opened ${item.label}`)}
                showMobileToggle={false}
              />

              <BottomNavbar
                fixed={false}
                floating={false}
                surface="muted"
                items={[
                  { id: "home", label: "Home", icon: <Home className="h-4 w-4" /> },
                  { id: "insights", label: "Insights", icon: <BarChart3 className="h-4 w-4" /> },
                  { id: "notes", label: "Notes", icon: <FileText className="h-4 w-4" /> },
                ]}
                defaultValue="home"
              />

              <ListGroup
                items={[
                  { id: "overview", label: "Overview", description: "Showcase landing" },
                  { id: "layouts", label: "Layouts", description: "Panels and cards" },
                  { id: "inputs", label: "Inputs", description: "Controls and forms" },
                ]}
                activeId={activeRoute}
                onSelect={setActiveRoute}
              />

              <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={5}
                  onPageChange={setCurrentPage}
                />
                <span className="text-sm text-fg-muted">Page {currentPage} of 5</span>
              </div>
              <div className="flex gap-4">
                <StatusDot variant="online" label="Online" />
                <StatusDot variant="busy" label="Busy" />
                <StatusDot variant="away" label="Away" />
                <StatusDot variant="offline" label="Offline" />
              </div>
            </div>
          </Panel>
        </div>

        <Panel
          title="Structure and presentation"
          description="Breadcrumbs, cards, panels, avatars, badges, divider, and status indicators."
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Avatar name="Ada Lovelace" size="lg" />
              <Avatar name="Grace Hopper" shape="rounded" />
              <Avatar name="Alan Turing" shape="square" />
              <StatusDot variant="busy" label="Busy" />
              <StatusDot variant="away" label="Away" />
              <StatusDot variant="offline" label="Offline" />
            </div>

            <Divider label="Content cards" />

            <div className="grid gap-4 md:grid-cols-2">{cards}</div>

            <Banner
              title="Banner message"
              description="Use this for a high-visibility notice or promotional callout."
              variant="info"
              action={<Button size="sm">Action</Button>}
            />
          </div>
        </Panel>
      </section>

      <section id="inputs" className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Panel
          title="Inputs and controls"
          description="Buttons, icon buttons, inputs, select, switch, tooltips, pagination, and progress."
        >
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Button>Primary button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning" appearance="outlined">
                Outlined
              </Button>
              <Button loading variant="info">
                Loading
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Tooltip content="Create new item">
                <IconButton
                  icon={<Plus className="h-4 w-4" />}
                  label="Create item"
                  variant="primary"
                />
              </Tooltip>
              <IconButton icon={<Download className="h-4 w-4" />} label="Download" />
              <IconButton icon={<Trash2 className="h-4 w-4" />} label="Delete" variant="danger" />
              <Button
                variant="primary"
                appearance="outlined"
                className="inline-flex items-center gap-2"
              >
                <Play className="h-4 w-4" />
                Play demo
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Input
                label="Search"
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search the library"
                clearable
              />
              <Input
                label="Password"
                type="password"
                value={passwordValue}
                onChange={(event) => setPasswordValue(event.target.value)}
                placeholder="Type a secret"
              />
              <Input
                label="Text"
                value={textValue}
                onChange={(event) => setTextValue(event.target.value)}
                placeholder="Describe the experience"
                variant="filled"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Select
                options={[
                  { id: "starter", label: "Starter" },
                  { id: "pro", label: "Pro" },
                  { id: "enterprise", label: "Enterprise" },
                ]}
                defaultOptionId="pro"
              />
              <div className="rounded-xl border border-line bg-surface p-4">
                <Switch label="Feature flag" checked={switchOn} onChange={setSwitchOn} />
                <div className="mt-3">
                  <ProgressBar
                    value={switchOn ? 84 : 36}
                    variant={switchOn ? "success" : "warning"}
                  />
                </div>
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="Micro interactions" description="Chips, divider, skeleton, tooltip, and quick notes.">
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {tagValues.map((tag) => (
                <Chip key={tag} label={tag} onRemove={() => handleRemoveTag(tag)} />
              ))}
            </div>

            <Divider label="Loading states" />

            <div className="space-y-3">
              <Skeleton />
              <Skeleton variant="circle" />
              <Skeleton variant="block" />
            </div>

            <div className="flex items-center gap-3">
              <Tooltip content="Helpful hint">
                <Button appearance="outlined" variant="help">
                  Hover me
                </Button>
              </Tooltip>
              <StatusDot variant="online" label="Live" />
            </div>
          </div>
        </Panel>
      </section>

      <section id="feedback" className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Feedback and content"
          description="Alerts, banners, empty states, cards, table, list groups, stepper, accordion, carousel, drawer, speed dial, and modal."
        >
          <div className="space-y-5">
            <Alert variant="warning" title="Heads up">
              Alerts are good for immediate feedback and urgent guidance.
            </Alert>
            <Alert variant="success" styleType="outlined" title="Success state">
              The surface styles still keep the message readable.
            </Alert>

            <EmptyState
              title="Nothing selected"
              description="Show an empty state when a filter, folder, or dataset has no results."
              icon={<Lightbulb className="h-7 w-7" />}
              action={<Button>Reset filters</Button>}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Panel title="List group" description="Interactive rows with an active selection.">
                <ListGroup
                  items={[
                    { id: "alpha", label: "Alpha lane", description: "Primary path" },
                    { id: "beta", label: "Beta lane", description: "Experiments" },
                    { id: "gamma", label: "Gamma lane", description: "Archived" },
                  ]}
                  activeId={activeListItem}
                  onSelect={setActiveListItem}
                />
              </Panel>

              <Panel title="Stepper" description="Useful for setup flows and multi-stage work.">
                <Stepper
                  items={[
                    { id: "plan", label: "Plan" },
                    { id: "build", label: "Build" },
                    { id: "ship", label: "Ship" },
                  ]}
                  activeStep={activeStep}
                />
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    appearance="outlined"
                    onClick={() => setActiveStep((value) => Math.max(0, value - 1))}
                  >
                    Back
                  </Button>
                  <Button size="sm" onClick={() => setActiveStep((value) => Math.min(2, value + 1))}>
                    Next
                  </Button>
                </div>
              </Panel>
            </div>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel title="Data views" description="Timeline, key value list, and table components.">
            <div className="space-y-5">
              <Timeline variant="compact" items={timelineItems} />
              <SimpleTable columns={tableColumns} rows={tableRows} />
            </div>
          </Panel>

          <Panel title="Card carousel" description="A compact slider for stitched content blocks.">
            <Carousel items={carouselSlides} />
          </Panel>

          <Panel title="Popover and drawers" description="Use the built-in drawer and a separate modal trigger.">
            <div className="flex flex-wrap items-center gap-3">
              <Drawer>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold tracking-tight text-fg">
                    Drawer content
                  </h3>
                  <p className="text-sm text-fg-muted">
                    This drawer opens from the built-in trigger and closes when you click outside it.
                  </p>
                  <Button size="sm">Inside drawer</Button>
                </div>
              </Drawer>

              <Button onClick={() => setModalOpen(true)}>Open modal</Button>

              <SpeedDial
                direction="up"
                actions={[
                  {
                    id: "refresh",
                    label: "Refresh",
                    icon: ArrowRight,
                    onClick: () => setLatestAction("Refreshed state"),
                  },
                  {
                    id: "save",
                    label: "Save",
                    icon: Check,
                    onClick: () => setLatestAction("Saved changes"),
                  },
                  {
                    id: "mail",
                    label: "Mail",
                    icon: Mail,
                    onClick: () => setLatestAction("Queued a message"),
                  },
                ]}
              />
            </div>
          </Panel>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Panel title="Accordion" description="Expandable content for dense information.">
          <Accordion
            items={[
              {
                id: "first",
                header: "Why this layout?",
                content: "It keeps the showcase readable while still calling every component.",
              },
              {
                id: "second",
                header: "What is covered?",
                content: "Buttons, navigation, layout, data, controls, and feedback patterns.",
              },
              {
                id: "third",
                header: "Can this be trimmed?",
                content: "Yes, but this version is intentionally exhaustive for previewing the library.",
              },
            ]}
            allowMultiple
            defaultOpenIds={["first"]}
          />
        </Panel>

        <Panel title="Display variants" description="Banner, badge, divider, and status examples.">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Neutral</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
            </div>

            <Divider />

            <div className="grid gap-3 sm:grid-cols-2">
              <KeyValueList
                items={[
                  { key: "Owner", value: "Design system" },
                  { key: "Version", value: "1.0" },
                  { key: "Theme", value: "Slate" },
                ]}
              />
              <Card
                title="Summary card"
                description="Cards are useful for side content, previews, or a CTA block."
                buttonLabel="Open"
              />
            </div>
          </div>
        </Panel>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Component atlas modal"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="primary" appearance="outlined" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setModalOpen(false)}>Confirm</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-fg-muted">
            The modal is controlled from App state so you can verify focus, overlay, and keyboard dismissal.
          </p>
          <KeyValueList
            items={[
              { key: "Open state", value: "Controlled" },
              { key: "Close method", value: "Escape or button" },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
}
