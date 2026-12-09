import React, { useEffect, useState } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { Input, Select, Sidebar, THEMES, THEME_META, useTheme, type Theme } from "@nitrobrain/ui";
import { SiteMobileNavbar } from "./SiteNavbar";
import {
  Activity,
  AlertTriangle,
  AlignLeft,
  AppWindow,
  ArrowLeftRight,
  Award,
  Bell,
  Calendar,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  CircleDot,
  ClipboardList,
  Code2,
  Columns3,
  CreditCard,
  Disc,
  FileQuestion,
  FileText,
  GalleryHorizontal,
  GitCommitHorizontal,
  Github,
  Hash,
  Home,
  Inbox,
  Info,
  Keyboard,
  LayoutGrid,
  LayoutTemplate,
  List,
  ListChecks,
  ListOrdered,
  Loader,
  Maximize2,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Minus,
  MousePointerClick,
  Navigation,
  Palette,
  PanelBottom,
  PanelLeft,
  PanelRight,
  PanelTop,
  PlusCircle,
  RectangleHorizontal,
  Rocket,
  Search,
  SlidersHorizontal,
  SunMoon,
  Table,
  TableProperties,
  Tag,
  Tags,
  TextCursorInput,
  ToggleRight,
  UserCircle,
  type LucideIcon,
} from "lucide-react";
import { showcaseCategories } from "../config/categories";
import { GITHUB_URL } from "../config/site";

const LG_QUERY = "(min-width: 1024px)";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia(LG_QUERY).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(LG_QUERY);
    const onChange = () => setIsDesktop(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}

const githubLinkClass =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle shadow-highlight hover:border-line-strong hover:text-fg transition-colors";

const themeOptions = THEMES.map((id) => ({
  id,
  label: THEME_META[id].label,
  icon: Palette,
}));

const componentIcons: Record<string, LucideIcon> = {
  infocard: Info,
  panel: PanelTop,
  card: CreditCard,
  accordion: ChevronsUpDown,
  divider: Minus,
  simpletable: Table,
  keyvaluelist: List,
  timeline: GitCommitHorizontal,
  listgroup: ListChecks,
  datatable: TableProperties,
  navbar: Navigation,
  sidebar: PanelLeft,
  bottomnavbar: PanelBottom,
  breadcrumbs: ChevronRight,
  tabs: AppWindow,
  segmentedcontrol: Columns3,
  pagination: ArrowLeftRight,
  stepper: ListOrdered,
  button: MousePointerClick,
  iconbutton: CircleDot,
  input: TextCursorInput,
  select: ChevronDown,
  switch: ToggleRight,
  checkbox: CheckSquare,
  radio: Disc,
  textarea: AlignLeft,
  slider: SlidersHorizontal,
  taginput: Tags,
  combobox: Search,
  datepicker: Calendar,
  form: ClipboardList,
  speeddial: PlusCircle,
  alert: AlertTriangle,
  banner: Megaphone,
  emptystate: Inbox,
  progressbar: Loader,
  skeleton: RectangleHorizontal,
  statusdot: Activity,
  tooltip: MessageSquare,
  numberticker: Hash,
  toast: Bell,
  popover: MessageCircle,
  notfound: FileQuestion,
  avatar: UserCircle,
  badge: Award,
  chip: Tag,
  carousel: GalleryHorizontal,
  drawer: PanelRight,
  modal: Maximize2,
  themetoggle: SunMoon,
  postcard: FileText,
  footer: LayoutTemplate,
  kbd: Keyboard,
  codesnippet: Code2,
};

export default function AppLayout() {
  const [searchValue, setSearchValue] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();
  const isDesktop = useIsDesktop();
  const location = useLocation();
  const navigate = useNavigate();

  const pathParts = location.pathname.split("/");
  const activeItemId =
    pathParts[1] === "components" && pathParts[2] ? pathParts[2].toLowerCase() : "overview";

  const handleItemSelect = (id: string) => {
    const cleanId = id.toLowerCase();
    navigate(cleanId === "overview" ? "/docs" : `/components/${cleanId}`);
  };

  const query = searchValue.trim().toLowerCase();
  const sidebarSections = [
    {
      title: "Getting Started",
      items: [{ id: "overview", label: "Overview", icon: Home }],
    },
    ...showcaseCategories
      .map((cat) => ({
        title: cat.title,
        items: cat.items
          .filter((item) => item.label.toLowerCase().includes(query))
          .map((item) => ({
            id: item.id,
            label: item.label,
            icon: componentIcons[item.id] ?? LayoutGrid,
          })),
      }))
      .filter((cat) => cat.items.length > 0),
  ];

  return (
    <div className="min-h-screen bg-canvas bg-[radial-gradient(60%_40%_at_20%_0%,rgb(var(--nb-help)/calc(0.08*var(--nb-glow))),transparent),radial-gradient(50%_35%_at_85%_0%,rgb(var(--nb-info)/calc(0.07*var(--nb-glow))),transparent)] text-fg">
      <main
        className={`mx-auto grid grid-cols-[minmax(0,1fr)] px-4 pt-6 pb-24 gap-6 transition-[grid-template-columns] duration-[350ms] ease-smooth ${sidebarCollapsed
          ? "lg:grid-cols-[68px_minmax(0,1fr)]"
          : "lg:grid-cols-[272px_minmax(0,1fr)]"
          } lg:px-6 lg:pb-6`}
      >
        <aside
          className="flex flex-col gap-3 lg:sticky lg:self-start"
          style={isDesktop ? { top: 24, height: "calc(100vh - 48px)" } : undefined}
        >
          <div className="min-h-0 flex-1">
            <Sidebar
              sections={sidebarSections}
              sticky
              collapsed={sidebarCollapsed}
              onCollapseChange={setSidebarCollapsed}
              activeItemId={activeItemId}
              onItemSelect={handleItemSelect}
              navHeader={
                <Input
                  type="search"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search components..."
                  clearable
                />
              }
              logo={
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="flex items-center gap-2.5 whitespace-nowrap"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-b from-primary-hi to-primary text-primary-fg">
                    <Rocket className="h-4 w-4" />
                  </div>
                  <span className="text-[17px] font-medium tracking-tight text-fg">NitroUI</span>
                </button>
              }
              footer={(collapsed: boolean) =>
                collapsed ? (
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={githubLinkClass}>
                    <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <Select
                      options={themeOptions}
                      defaultOptionId={theme}
                      onOptionSelect={(id) => setTheme(id as Theme)}
                      className="min-w-0 flex-1"
                      placement="top"
                    />
                    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={githubLinkClass}>
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                )
              }
              className="rounded-2xl border border-line"
            />
          </div>
        </aside>

        <div className="space-y-6">
          <Outlet />
        </div>
      </main>
      <SiteMobileNavbar activeItemId="docs" className="lg:hidden" />
      <ScrollRestoration />
    </div>
  );
}
