import { Avatar, Button, Navbar } from "@nitrobrain/ui";
import { Rocket } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
      const items = [
        { id: "f1", label: "Dashboard", href: "" },
        { id: "f2", label: "Billing", href: "" },
        { id: "f3", label: "Support", href: "" },
      ];
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Solid Style Navbar (with branding logo and button endslot)</p>
            <div className="relative border border-line rounded-xl overflow-hidden bg-inset p-2">
              <Navbar
                sticky={false}
                surface="solid"
                logo={<span className="font-semibold flex items-center gap-1.5"><Rocket className="h-4 w-4" /> SolidBar</span>}
                items={items}
                activeItemId={state.navDemo1 || "f1"}
                onItemClick={(item) => setState({ navDemo1: item.id })}
                endSlot={<Button size="sm">Register</Button>}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Glass Surface Navbar (with Search Bar, User Profile Menu, and Theme Toggle)</p>
            <div className="relative border border-line rounded-xl overflow-hidden bg-inset p-2">
              <Navbar
                sticky={false}
                surface="glass"
                logo={<span className="font-semibold flex items-center gap-1.5 text-info"><Rocket className="h-4 w-4" /> GlassSys</span>}
                items={items}
                activeItemId={state.navDemo2 || "f1"}
                onItemClick={(item) => setState({ navDemo2: item.id })}
                search
                floating={false}
                searchValue={state.navSearchDemo || ""}
                onSearchChange={(v) => setState({ navSearchDemo: v })}
                searchPlaceholder="Search database..."
                userMenu={
                  <div className="flex items-center gap-1 text-xs font-medium pr-3 cursor-pointer">
                    <Avatar name="Grace Hopper" size="sm" />
                    <span>Grace H.</span>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      );
    };

  return <DemoSandbox render={renderDemo} />;
}
