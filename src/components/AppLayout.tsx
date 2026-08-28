import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Avatar,
  Button,
  Navbar,
  Sidebar,
  StatusDot,
  ThemeToggle
} from "@nitrobrain/ui";
import {
  Home,
  LayoutGrid,
  Rocket,
  Sparkles
} from "lucide-react";
import { showcaseCategories } from "../config/categories";
import routes from "../config/routes";

const navItems = [
  { id: "overview", label: "Overview", href: "/" },
  { id: "layout", label: "Layout", href: "/components/panel" },
  { id: "inputs", label: "Inputs", href: "/components/button" },
  { id: "feedback", label: "Feedback", href: "/components/alert" },
];

const getPascalName = (name: string) => {
  if (name === "button") return "Buttons";
  if (name === "input") return "Inputs";
  if (name === "tab") return "Tabs";
  return name.charAt(0).toUpperCase() + name.slice(1);
};

export default function AppLayout() {
  const [searchValue, setSearchValue] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const pathParts = location.pathname.split("/");
  let activeItemId = "overview";
  if (pathParts[1] === "components" && pathParts[2]) {
    activeItemId = pathParts[2].toLowerCase();
  }

  const handleItemSelect = (id: string) => {
    const cleanId = id.toLowerCase();
    if (cleanId === "overview") {
      navigate("/");
    } else {
      getPascalName(cleanId);
      navigate(`/components/${cleanId}`);
    }
  };

  const filteredSidebarSections = [
    {
      title: "Getting Started",
      items: [
        { id: "overview", label: "Overview", icon: Home },
      ],
    },
    ...showcaseCategories.map((cat) => {
      const matchedItems = cat.items.filter((item) =>
        item.label.toLowerCase().includes(searchValue.toLowerCase())
      );
      return {
        title: cat.title,
        items: matchedItems.map((item) => ({
          id: item.id,
          label: item.label,
          icon: LayoutGrid,
        })),
      };
    }).filter((cat) => cat.items.length > 0),
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.08),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.12),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-900">
      <Navbar
        sticky
        rounded="2xl"
        surface="glass"
        logo={
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900">
            <Sparkles className="h-4 w-4" />
            NitroUI Atlas
          </span>
        }
        items={navItems}
        activeItemId={activeItemId === "overview" ? "overview" : "layout"}
        onItemClick={(item) => navigate(item.href)}
        search
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        searchPlaceholder="Search components..."
        userMenu={
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-600">
            <Avatar name="Nitro Brain" size="sm" />
            <span className="hidden sm:inline">Preview mode</span>
          </div>
        }
        endSlot={
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button size="sm" appearance="outlined" variant="primary" onClick={() => navigate("/")}>
              View docs
            </Button>
          </div>
        }
      />

      <main className="mx-auto grid px-4 py-6 pb-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-6">
        <aside className="lg:sticky lg:top-24 lg:self-start lg:pr-6">
          <Sidebar
            sections={filteredSidebarSections}
            sticky
            defaultCollapsed={false}
            activeItemId={activeItemId}
            onItemSelect={handleItemSelect}
            logo={
              <div className="flex items-center gap-2">
                <Rocket className="h-4 w-4 text-slate-700" />
                <span className="font-semibold tracking-tight text-slate-900">Component rail</span>
              </div>
            }
            footer={
              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <StatusDot variant="online" label="Ready" />
                <span>{routes[0].children.length - 2}</span>
              </div>
            }
            className="overflow-hidden rounded-3xl shadow-sm"
          />
        </aside>

        <div className="space-y-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
