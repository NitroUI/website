import React from "react";
import { Avatar, Button, Navbar } from "@nitrobrain/ui";
import {
  Home,
  Rocket,
  Search,
  Sparkles,
  User
} from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function NavbarPage() {
  const item = {
    id: "navbar",
    name: "Navbar",
    description: "Header navigation bar supporting sticky positioning, branding, item highlights, search inputs, and menu buttons.",
    props: [
      { name: "items", type: "NavbarItem[]", default: "[]", description: "Nav items list" },
      { name: "activeItemId", type: "string", default: "—", description: "ID of currently active item" },
      { name: "onItemClick", type: "(item: unknown) => void", default: "—", description: "Click event handler" },
      { name: "sticky", type: "boolean", default: "false", description: "Fix navbar to top of layout viewport" },
      { name: "surface", type: "'glass' | 'solid'", default: "'solid'", description: "Background theme" },
      { name: "search", type: "boolean", default: "false", description: "Display inline search field" },
      { name: "searchValue", type: "string", default: "''", description: "Search query text" },
      { name: "onSearchChange", type: "(v: string) => void", default: "—", description: "Search input text handler" },
      { name: "logo", type: "React.ReactNode", default: "—", description: "Logo icon/text slot" },
      { name: "userMenu", type: "React.ReactNode", default: "—", description: "User avatar menu area" },
      { name: "endSlot", type: "React.ReactNode", default: "—", description: "Additional button items slot" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Navbar, Button } from \"@nitrobrain/ui\";\nimport { Sparkles } from \"lucide-react\";\n\nexport default function Example() {\n  const [active, setActive] = useState(\"dash\");\n\n  const items = [\n    { id: \"dash\", label: \"Dashboard\", href: \"#\" },\n    { id: \"billing\", label: \"Billing\", href: \"#\" },\n    { id: \"support\", label: \"Support\", href: \"#\" }\n  ];\n\n  return (\n    <Navbar\n      surface=\"glass\"\n      logo={\n        <span className=\"font-bold flex items-center gap-1.5\">\n          <Sparkles className=\"h-4 w-4\" /> NitroUI\n        </span>\n      }\n      items={items}\n      activeItemId={active}\n      onItemClick={(item) => setActive(item.id)}\n      endSlot={<Button size=\"sm\">Register</Button>}\n    />\n  );\n}",
    renderDemo: (state, setState) => {
      const items = [
        { id: "f1", label: "Dashboard", href: "#" },
        { id: "f2", label: "Billing", href: "#" },
        { id: "f3", label: "Support", href: "#" },
      ];
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Solid Style Navbar (with branding logo and button endslot)</p>
            <div className="relative border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-2">
              <Navbar
                sticky={false}
                surface="solid"
                logo={<span className="font-bold flex items-center gap-1.5"><Sparkles className="h-4 w-4" /> SolidBar</span>}
                items={items}
                activeItemId={state.navDemo1 || "f1"}
                onItemClick={(item) => setState({ navDemo1: item.id })}
                endSlot={<Button size="sm">Register</Button>}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Glass Surface Navbar (with Search Bar, User Profile Menu, and Theme Toggle)</p>
            <div className="relative border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-2">
              <Navbar
                sticky={false}
                surface="glass"
                logo={<span className="font-bold flex items-center gap-1.5 text-indigo-600"><Rocket className="h-4 w-4" /> GlassSys</span>}
                items={items}
                activeItemId={state.navDemo2 || "f1"}
                onItemClick={(item) => setState({ navDemo2: item.id })}
                search
                searchValue={state.navSearchDemo || ""}
                onSearchChange={(v) => setState({ navSearchDemo: v })}
                searchPlaceholder="Search database..."
                userMenu={
                  <div className="flex items-center gap-1 bg-white border rounded-full p-1 text-xs font-medium pr-3">
                    <Avatar name="Grace Hopper" size="sm" />
                    <span>Grace H.</span>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      );
    },
  };
  
  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={item.renderDemo}
    />
  );
}
