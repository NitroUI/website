import { BottomNavbar } from "@nitrobrain/ui";
import { Bell, Home, Search, User } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
      const items = [
        { id: "home", label: "Home", icon: <Home className="h-5 w-5" /> },
        { id: "search", label: "Search", icon: <Search className="h-5 w-5" /> },
        { id: "alerts", label: "Alerts", icon: <Bell className="h-5 w-5" />, badge: 4 },
        { id: "profile", label: "Account", icon: <User className="h-5 w-5" /> },
      ];
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Glass Surface BottomNavbar (with labels & active alerts badge)</p>
            <div className="relative border border-line rounded-xl p-2 bg-inset overflow-hidden">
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
            <p className="text-xs font-semibold text-fg-muted mb-2">Solid Surface BottomNavbar (Labels hidden)</p>
            <div className="relative border border-line rounded-xl p-2 bg-inset overflow-hidden">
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
            <p className="text-xs font-semibold text-fg-muted mb-2">Muted Surface BottomNavbar</p>
            <div className="relative border border-line rounded-xl p-2 bg-inset overflow-hidden">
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
    };
  
  return <DemoSandbox render={renderDemo} />;
}
