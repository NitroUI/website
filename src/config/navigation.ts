export interface SiteNavItem {
  id: string;
  label: string;
  href: string;
}

export const siteNavItems: SiteNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "templates", label: "Templates", href: "/templates" },
];
