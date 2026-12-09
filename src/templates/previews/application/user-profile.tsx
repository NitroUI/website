import { Avatar, Badge, Button, KeyValueList, StatusDot, Timeline } from "@nitrobrain/ui";
import { Mail, MapPin } from "lucide-react";
import { PreviewPanel, type TemplatePreviewProps } from "../../shared";
import { cx } from "../../utils";

const activity = [
  {
    id: "a1",
    title: "Shipped the component library v2",
    description: "Published 15 themes and a new docs experience.",
    timestamp: "2h ago",
  },
  {
    id: "a2",
    title: "Reviewed the dashboard template",
    description: "Left feedback on chart spacing and empty states.",
    timestamp: "Yesterday",
  },
  {
    id: "a3",
    title: "Joined the design systems guild",
    description: "Now collaborating with 42 other maintainers.",
    timestamp: "Last week",
  },
];

export function UserProfilePreview({ compact = false }: TemplatePreviewProps) {
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="h-16 bg-gradient-to-r from-primary/30 via-info/20 to-transparent" />
        <div className="px-4 pb-4">
          <div className="-mt-6 flex flex-wrap items-end justify-between gap-2">
            <Avatar name="Ada Lovelace" size="lg" />
            <div className="flex items-center gap-2">
              <Button size="sm">Follow</Button>
              <Button size="sm" appearance="outlined" variant="secondary">
                Message
              </Button>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h3 className="text-base font-medium tracking-tight text-fg">Ada Lovelace</h3>
            <Badge variant="primary" size="sm">
              Pro
            </Badge>
            <StatusDot variant="online" label="Available" />
          </div>
          <p className="mt-1 text-[11px] text-fg-muted">
            Design engineer building calm, token-driven interfaces.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-fg-subtle">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              London, UK
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3" />
              ada@nitrobrain.dev
            </span>
          </div>
          <div className="mt-3 flex gap-4 border-t border-line pt-3">
            {[
              { label: "Projects", value: "18" },
              { label: "Followers", value: "2.4k" },
              { label: "Following", value: "184" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-sm font-medium text-fg">{stat.value}</p>
                <p className="text-[10px] text-fg-subtle">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={cx("grid gap-3", compact ? "grid-cols-1" : "grid-cols-2")}>
        <PreviewPanel className="space-y-2">
          <p className="text-xs font-medium text-fg">About</p>
          <KeyValueList
            items={[
              { key: "Team", value: "Design Systems" },
              { key: "Focus", value: "Components & tokens" },
              { key: "Timezone", value: "GMT+0" },
            ]}
          />
        </PreviewPanel>
        <PreviewPanel className="space-y-3">
          <p className="text-xs font-medium text-fg">Recent activity</p>
          <Timeline items={compact ? activity.slice(0, 2) : activity} />
        </PreviewPanel>
      </div>
    </div>
  );
}
