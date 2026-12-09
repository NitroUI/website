import React from "react";
import { Outlet, ScrollRestoration, useNavigate } from "react-router-dom";
import { Button, ThemeToggle } from "@nitrobrain/ui";
import { Github, Rocket } from "lucide-react";

import { GITHUB_URL } from "../config/site";

export default function TemplatesLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-sm font-medium tracking-tight text-fg"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-inset text-fg">
                <Rocket className="h-4 w-4" />
              </span>
              NitroUI
            </button>
            <span className="text-fg-faint">/</span>
            <span className="text-sm text-fg-muted">Templates</span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              size="sm"
              appearance="outlined"
              variant="secondary"
              onClick={() => navigate("/docs")}
            >
              Docs
            </Button>
            <Button
              size="sm"
              appearance="outlined"
              variant="secondary"
              onClick={() => window.open(GITHUB_URL, "_blank", "noopener")}
            >
              <span className="inline-flex items-center gap-1.5">
                <Github className="h-3.5 w-3.5" />
                GitHub
              </span>
            </Button>
            <ThemeToggle size="md" />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <ScrollRestoration />
    </div>
  );
}
