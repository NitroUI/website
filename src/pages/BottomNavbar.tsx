import React from "react";
import { BottomNavbar } from "@nitrobrain/ui";
import {
  Bell,
  Home,
  Search,
  User
} from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function BottomnavbarPage() {
  const item = {
    id: "bottomnavbar",
    name: "BottomNavbar",
    description: "Compact navigation bar designed for mobile display, supporting layout badges and dynamic icons.",
    props: [
      { name: "items", type: "BottomNavbarItem[]", default: "[]", description: "Item collection array" },
      { name: "value", type: "string", default: "—", description: "Active ID of current navigation state" },
      { name: "onValueChange", type: "(id: string) => void", default: "—", description: "Action callback" },
      { name: "fixed", type: "boolean", default: "true", description: "Pins bottom navigation to screen border" },
      { name: "surface", type: "'glass' | 'solid' | 'muted'", default: "'glass'", description: "Background theme styling" },
      { name: "showLabels", type: "boolean", default: "true", description: "Toggle tab label text visibility" },
    ],
    code: "import React, { useState } from \"react\";\nimport { BottomNavbar } from \"@nitrobrain/ui\";\nimport { Home, Search, Bell, User } from \"lucide-react\";\n\nexport default function Example() {\n  const [activeTab, setActiveTab] = useState(\"home\");\n\n  const items = [\n    { id: \"home\", label: \"Home\", icon: <Home className=\"h-5 w-5\" /> },\n    { id: \"search\", label: \"Search\", icon: <Search className=\"h-5 w-5\" /> },\n    { id: \"alerts\", label: \"Alerts\", icon: <Bell className=\"h-5 w-5\" />, badge: 3 },\n    { id: \"profile\", label: \"Account\", icon: <User className=\"h-5 w-5\" /> },\n  ];\n\n  return (\n    <BottomNavbar\n      items={items}\n      value={activeTab}\n      onValueChange={setActiveTab}\n      surface=\"glass\"\n      fixed={false}\n    />\n  );\n}",
    renderDemo: (state, setState) => {
      const items = [
        { id: "home", label: "Home", icon: <Home className="h-5 w-5" /> },
        { id: "search", label: "Search", icon: <Search className="h-5 w-5" /> },
        { id: "alerts", label: "Alerts", icon: <Bell className="h-5 w-5" />, badge: 4 },
        { id: "profile", label: "Account", icon: <User className="h-5 w-5" /> },
      ];
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Glass Surface BottomNavbar (with labels & active alerts badge)</p>
            <div className="relative border border-slate-200 rounded-xl p-2 bg-slate-50 overflow-hidden">
              <BottomNavbar
                fixed={false}
                surface="glass"
                items={items}
                value={state.bottomNavDemo1 || "home"}
                onValueChange={(id) => setState({ bottomNavDemo1: id })}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Solid Surface BottomNavbar (Labels hidden)</p>
            <div className="relative border border-slate-200 rounded-xl p-2 bg-slate-50 overflow-hidden">
              <BottomNavbar
                fixed={false}
                surface="solid"
                showLabels={false}
                items={items}
                value={state.bottomNavDemo2 || "search"}
                onValueChange={(id) => setState({ bottomNavDemo2: id })}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Muted Surface BottomNavbar</p>
            <div className="relative border border-slate-200 rounded-xl p-2 bg-slate-50 overflow-hidden">
              <BottomNavbar
                fixed={false}
                surface="muted"
                items={items}
                value={state.bottomNavDemo3 || "alerts"}
                onValueChange={(id) => setState({ bottomNavDemo3: id })}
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
