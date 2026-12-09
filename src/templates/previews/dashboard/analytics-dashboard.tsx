import type React from "react";
import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  DataTable,
  IconButton,
  NumberTicker,
  Panel,
  ProgressBar,
  Sidebar,
  ThemeToggle,
} from "@nitrobrain/ui";
import {
  Activity,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  CreditCard,
  Download,
  Facebook,
  Instagram,
  Linkedin,
  MoreHorizontal,
  Package,
  Settings,
  ShoppingBag,
  Users,
  Youtube,
  Wallet,
} from "lucide-react";

type Order = {
  id: string;
  customer: string;
  email: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending" | "Refunded";
};

type Channel = {
  name: string;
  amount: string;
  share: number;
  tone: "primary" | "success" | "warning" | "danger";
};

type OrderColumn = {
  key: keyof Order & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  render?: (value: Order[keyof Order], order: Order) => React.ReactNode;
};

const orders: Order[] = [
  {
    id: "#NB-1082",
    customer: "Olivia Rhye",
    email: "olivia@acme.co",
    date: "Dec 9, 2026",
    amount: "$480.00",
    status: "Paid",
  },
  {
    id: "#NB-1081",
    customer: "Phoenix Baker",
    email: "phoenix@acme.co",
    date: "Dec 9, 2026",
    amount: "$235.00",
    status: "Pending",
  },
  {
    id: "#NB-1080",
    customer: "Lana Steiner",
    email: "lana@acme.co",
    date: "Dec 8, 2026",
    amount: "$1,240.00",
    status: "Paid",
  },
  {
    id: "#NB-1079",
    customer: "Demi Wilkinson",
    email: "demi@acme.co",
    date: "Dec 8, 2026",
    amount: "$89.00",
    status: "Refunded",
  },
];

const channels: Channel[] = [
  { name: "Online store", amount: "$24,146", share: 72, tone: "primary" },
  { name: "Marketplace", amount: "$12,834", share: 54, tone: "success" },
  { name: "Social media", amount: "$8,214", share: 38, tone: "warning" },
  { name: "Direct", amount: "$3,100", share: 24, tone: "danger" },
];

const orderStatusTone = {
  Paid: "success",
  Pending: "warning",
  Refunded: "neutral",
} as const;

export interface AnalyticsDashboardPreviewProps {
  compact?: boolean;
}

export function AnalyticsDashboardPreview({ compact = false }: AnalyticsDashboardPreviewProps) {
  const [activeItem, setActiveItem] = useState("overview");

  const orderColumns: OrderColumn[] = [
    { key: "id", header: "Order", sortable: true },
    {
      key: "customer",
      header: "Customer",
      render: (_value: Order[keyof Order], order: Order) => (
        <div className="flex items-center gap-2">
          <Avatar name={order.customer} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-fg">{order.customer}</p>
            <p className="truncate text-[10px] text-fg-subtle">{order.email}</p>
          </div>
        </div>
      ),
    },
    { key: "date", header: "Date" },
    { key: "amount", header: "Amount", align: "right" as const },
    {
      key: "status",
      header: "Status",
      render: (value: Order[keyof Order]) => (
        <Badge variant={orderStatusTone[String(value) as Order["status"]]} size="sm">
          {String(value)}
        </Badge>
      ),
    },
  ];

  return (
    <div
      className={
        compact
          ? "grid min-h-[48rem] grid-cols-1 gap-2 font-sans md:h-dvh md:min-h-0 md:grid-rows-1 md:grid-cols-[auto_minmax(0,1fr)] md:overflow-hidden"
          : "grid min-h-[48rem] grid-cols-1 gap-3 font-sans md:h-dvh md:min-h-0 md:grid-rows-1 md:grid-cols-[auto_minmax(0,1fr)] md:overflow-hidden"
      }
    >
      <Sidebar
        sections={[
          {
            title: "Store",
            items: [
              { id: "overview", label: "Overview", icon: Activity },
              { id: "orders", label: "Orders", icon: ShoppingBag, badge: 12 },
              { id: "customers", label: "Customers", icon: Users },
              { id: "products", label: "Products", icon: Package },
            ],
          },
          {
            title: "Workspace",
            items: [
              { id: "payouts", label: "Payouts", icon: CreditCard },
              { id: "settings", label: "Settings", icon: Settings },
            ],
          },
        ]}
        activeItemId={activeItem}
        onItemSelect={setActiveItem}
        logo={<span className="font-semibold tracking-tight text-fg">Dashboard</span>}
        footer={(collapsed: boolean) =>
          collapsed ? (
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-inset text-xs font-semibold text-fg"
              title="Shohruxmirzo Usmonov"
              aria-label="Shohruxmirzo Usmonov"
            >
              AJ
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Avatar name="Alex Johnson" size="sm" />
                <div>
                  <p className="text-[10px] font-medium text-fg">
                    Alex Johnson
                  </p>
                  <p className="text-[9px] text-fg-subtle">Admin</p>
                </div>
              </div>

              <div className="border-t border-line pt-3">
                <p className="mb-2 text-[10px] font-medium text-fg-muted">
                  Social accounts
                </p>
                <div className="flex items-center gap-2">
                  {[
                    { name: "Instagram", href: "https://instagram.com", icon: Instagram },
                    { name: "Facebook", href: "https://facebook.com", icon: Facebook },
                    { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
                    { name: "YouTube", href: "https://youtube.com", icon: Youtube },
                  ].map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      title={name}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle shadow-highlight transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )
        }
        sticky={false}
        mobileLayout="drawer"
        className="h-full !max-h-none rounded-xl border border-line"
      />
      <main className="min-h-0 w-full min-w-0 space-y-3 overflow-y-auto pr-1 md:h-full">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] text-fg-subtle">Workspace / Overview</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Good morning, Alex
            </h2>
            <p className="mt-0.5 text-[11px] text-fg-muted">
              Here&apos;s what&apos;s happening with your store today.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle size="sm" />
            <IconButton
              label="Notifications"
              size="sm"
              icon={<Bell className="h-3.5 w-3.5" />}
            />
            <Button size="sm" appearance="outlined" variant="secondary">
              <span className="inline-flex items-center gap-1.5">
                <Download className="h-3 w-3" />
                Export
              </span>
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
          {[
            { label: "Total revenue", value: "$48,294", delta: "+12.8%", icon: Wallet },
            { label: "Orders", value: "1,284", delta: "+8.2%", icon: ShoppingBag },
            { label: "Customers", value: "8,549", delta: "+4.6%", icon: Users },
            { label: "Avg. order value", value: "$37.61", delta: "+2.4%", icon: CreditCard },
          ].map(({ label, value, delta, icon: Icon }) => (
            <Panel key={label}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] text-fg-muted">{label}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-fg">{value}</p>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-inset text-fg-muted">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <Badge variant="success" size="sm">
                  <span className="inline-flex items-center gap-0.5">
                    <ArrowUpRight className="h-2.5 w-2.5" />
                    {delta}
                  </span>
                </Badge>
                <span className="text-[9px] text-fg-subtle">vs last month</span>
              </div>
            </Panel>
          ))}
        </div>

        <div className="grid gap-3 xl:grid-cols-2">
          <Panel
            title="Revenue this month"
            description="Monthly sales against your revenue goal."
            actions={<Badge variant="success" size="sm">+12.8%</Badge>}
          >
            <NumberTicker value={48294} prefix="$" label="Total revenue" />
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-[10px]">
                <span className="text-fg-muted">Monthly goal</span>
                <span className="font-medium text-fg">$60,000</span>
              </div>
              <ProgressBar value={48294} max={60000} variant="primary" />
              <div className="mt-2 flex items-center justify-between text-[9px] text-fg-subtle">
                <span>80% of target</span>
                <span>$11,706 remaining</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[10px]">
              <ArrowUpRight className="h-3 w-3 text-success" />
              <span className="font-medium text-success">12.8% growth</span>
              <span className="text-fg-subtle">compared to last month</span>
            </div>
          </Panel>

          <Panel
            title="Sales by channel"
            description="Revenue contribution"
            actions={<IconButton label="More channel options" icon={<MoreHorizontal className="h-4 w-4" />} size="sm" />}
          >
            <div className="space-y-4">
              {channels.map((channel) => (
                <div key={channel.name}>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-fg-muted">{channel.name}</span>
                    <span className="text-[10px] font-medium text-fg">{channel.amount}</span>
                  </div>
                  <ProgressBar value={channel.share} variant={channel.tone} />
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-line pt-3 text-[10px]">
                <span className="text-fg-muted">Compared to last month</span>
                <Badge variant="success" size="sm">+8.4%</Badge>
              </div>
            </div>
          </Panel>
        </div>

        <Panel
          title="Recent orders"
          description="You received 48 orders this week."
          actions={
            <div className="flex items-center gap-2">
              <Button size="sm" appearance="outlined" variant="secondary">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3 w-3" />
                  This week
                  <ChevronDown className="h-3 w-3" />
                </span>
              </Button>
              <Button size="sm" appearance="outlined" variant="secondary">View all</Button>
            </div>
          }
        >
          <DataTable<Order>
            rowKey="id"
            data={orders}
            columns={orderColumns}
            compact
            emptyMessage="No orders yet."
          />
          <div className="mt-2 flex items-center justify-between text-[10px] text-fg-subtle">
            <span>Showing 4 of 48 orders</span>
            <span>Updated just now</span>
          </div>
        </Panel>
      </main>
    </div>
  );
}
