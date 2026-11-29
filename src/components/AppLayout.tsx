import React, { useEffect, useState } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { Input, Sidebar, ThemeToggle } from "@nitrobrain/ui";
import { Github, Home, LayoutGrid, Rocket } from "lucide-react";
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

export default function AppLayout() {
  const [searchValue, setSearchValue] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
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
          .map((item) => ({ id: item.id, label: item.label, icon: LayoutGrid })),
      }))
      .filter((cat) => cat.items.length > 0),
  ];

  return (
    <div className="min-h-screen bg-canvas bg-[radial-gradient(60%_40%_at_20%_0%,rgb(var(--nb-help)/calc(0.08*var(--nb-glow))),transparent),radial-gradient(50%_35%_at_85%_0%,rgb(var(--nb-info)/calc(0.07*var(--nb-glow))),transparent)] text-fg">
      <main
        className={`mx-auto grid grid-cols-[minmax(0,1fr)] px-4 py-6 gap-6 transition-[grid-template-columns] duration-[350ms] ease-smooth ${sidebarCollapsed
          ? "lg:grid-cols-[68px_minmax(0,1fr)]"
          : "lg:grid-cols-[272px_minmax(0,1fr)]"
          } lg:px-6`}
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
                  <div className="flex items-center justify-between gap-3">
                    <ThemeToggle size="sm" />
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
      <ScrollRestoration />
    </div>
  );
}
