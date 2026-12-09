import type React from "react";
import { useState } from "react";
import { Badge, Button, EmptyState, SegmentedControl } from "@nitrobrain/ui";
import { Bell, BellOff, CheckCheck, CreditCard, Megaphone, MessageSquare, Shield, ShieldCheck, UserPlus, Users } from "lucide-react";
import { clsx as cx } from "clsx";

export interface NotificationsPreviewProps {
  compact?: boolean;
}

type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  kind: "mention" | "billing" | "system" | "team";
  icon: React.ReactNode;
};

const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Grace mentioned you",
    description: "Can you review the new dashboard template before Friday?",
    time: "12m ago",
    kind: "mention",
    icon: <MessageSquare className="h-3.5 w-3.5" />,
  },
  {
    id: "n2",
    title: "Payment received",
    description: "Invoice NB-2048 for $1,240.00 was paid successfully.",
    time: "1h ago",
    kind: "billing",
    icon: <CreditCard className="h-3.5 w-3.5" />,
  },
  {
    id: "n3",
    title: "New sign-in to your account",
    description: "Chrome on macOS · London, UK. Was this you?",
    time: "3h ago",
    kind: "system",
    icon: <ShieldCheck className="h-3.5 w-3.5" />,
  },
  {
    id: "n4",
    title: "Ada invited you to Nitro Labs",
    description: "Join the workspace to collaborate on the design system.",
    time: "Yesterday",
    kind: "team",
    icon: <UserPlus className="h-3.5 w-3.5" />,
  },
  {
    id: "n5",
    title: "Product update",
    description: "DataTable now supports sticky headers and column resizing.",
    time: "2d ago",
    kind: "system",
    icon: <Megaphone className="h-3.5 w-3.5" />,
  },
];

export function NotificationsPreview({ compact = false }: NotificationsPreviewProps) {
  const [filter, setFilter] = useState("all");
  const [readIds, setReadIds] = useState<string[]>([]);

  const isUnread = (item: NotificationItem) => !readIds.includes(item.id);
  const unreadCount = notifications.filter(isUnread).length;
  const visible = notifications.filter((item) => {
    if (filter === "unread") return isUnread(item);
    if (filter === "mentions") return item.kind === "mention";
    return true;
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Notifications</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Mentions, billing events and workspace activity in one place.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <>
            <Badge variant={unreadCount > 0 ? "info" : "neutral"} size="sm">
              {unreadCount} unread
            </Badge>
            <Button
              size="sm"
              appearance="outlined"
              variant="secondary"
              onClick={() => setReadIds(notifications.map((item) => item.id))}
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </span>
            </Button>
          </>
        </div>
      </div>

      <div className="-mx-1 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <SegmentedControl
          items={[
            { id: "all", label: "All" },
            { id: "unread", label: "Unread" },
            { id: "mentions", label: "Mentions" },
          ]}
          value={filter}
          onChange={setFilter}
          className="min-w-max"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {visible.length === 0 ? (
          <EmptyState
            title="You are all caught up"
            description="New mentions and activity will appear here."
            icon={<BellOff className="h-5 w-5" />}
          />
        ) : (
          <div className={cx("divide-y divide-line", compact && visible.length > 3 && "[&>*:nth-child(n+4)]:hidden")}>
            {visible.map((item) => {
              const unread = isUnread(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setReadIds((current) => (unread ? [...current, item.id] : current))}
                  className="flex w-full items-start gap-3 px-3 py-2.5 text-left transition-colors hover:bg-overlay/[0.03]"
                >
                  <span
                    className={cx(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                      item.kind === "mention"
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-line bg-inset text-fg-muted"
                    )}
                  >
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-[11px] font-medium text-fg">{item.title}</span>
                      {unread && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-fg-muted">
                      {item.description}
                    </span>
                    <span className="mt-1 flex items-center gap-2 text-[9px] uppercase tracking-[0.08em] text-fg-subtle">
                      <Bell className="h-2.5 w-2.5" />
                      {item.time}
                      {item.kind === "mention" && (
                        <Badge variant="primary" size="sm" rounded>
                          Mention
                        </Badge>
                      )}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5" />
            Notification preferences control what lands here.
          </span>
          <Button size="sm" appearance="outlined" variant="secondary">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              Manage preferences
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
