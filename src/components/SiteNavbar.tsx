import { Button, Navbar, ThemeToggle } from "@nitrobrain/ui";
import { Github, Rocket } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { siteNavItems } from "../config/navigation";
import { GITHUB_URL } from "../config/site";

interface SiteNavbarProps {
  activeItemId: string;
}

export default function SiteNavbar({ activeItemId }: SiteNavbarProps) {
  const navigate = useNavigate();

  return (
    <div
      className="sticky top-4 z-[100] mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      onClickCapture={(event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest("a");
        if (link?.origin !== window.location.origin) return;

        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          event.stopPropagation();
          return;
        }

        event.preventDefault();
      }}
    >
      <Navbar
        surface="glass"
        rounded="2xl"
        logo={
          <span className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-fg">
            <Rocket className="h-4 w-4" />
            NitroUI
          </span>
        }
        items={siteNavItems}
        activeItemId={activeItemId}
        onItemClick={(item) => navigate(item.href)}
        endSlot={
          <div className="flex items-center gap-2">
            <ThemeToggle themes={["white", "dark"]} size="md" />
            <Button
              size="md"
              appearance="outlined"
              variant="primary"
              onClick={() => window.open(GITHUB_URL, "_blank", "noopener")}
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" />
                GitHub
              </span>
            </Button>
          </div>
        }
      />
    </div>
  );
}
