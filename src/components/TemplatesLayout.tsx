import React from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";

import SiteNavbar from "./SiteNavbar";

export default function TemplatesLayout() {
  return (
    <div className="min-h-screen bg-canvas text-fg">
      <SiteNavbar activeItemId="templates" />

      <main className="mx-auto w-full max-w-7xl px-4 pt-8 pb-24 sm:px-6 md:pb-8 lg:px-8">
        <Outlet />
      </main>

      <ScrollRestoration />
    </div>
  );
}
