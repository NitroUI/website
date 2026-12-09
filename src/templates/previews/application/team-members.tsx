import { useState } from "react";
import { Avatar, Badge, Button, EmptyState, IconButton, Input, StatusDot } from "@nitrobrain/ui";
import { MoreHorizontal, Search, UserPlus } from "lucide-react";
export interface TeamMembersPreviewProps {
  compact?: boolean;
}

type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Member" | "Viewer";
  status: "online" | "away" | "offline";
  statusLabel: string;
};

const teamMembers: TeamMember[] = [
  {
    id: "m1",
    name: "Ada Lovelace",
    email: "ada@nitrobrain.dev",
    role: "Owner",
    status: "online",
    statusLabel: "Online",
  },
  {
    id: "m2",
    name: "Grace Hopper",
    email: "grace@nitrobrain.dev",
    role: "Admin",
    status: "online",
    statusLabel: "Online",
  },
  {
    id: "m3",
    name: "Alan Turing",
    email: "alan@nitrobrain.dev",
    role: "Member",
    status: "away",
    statusLabel: "Away",
  },
  {
    id: "m4",
    name: "Katherine Johnson",
    email: "katherine@nitrobrain.dev",
    role: "Member",
    status: "offline",
    statusLabel: "Offline",
  },
  {
    id: "m5",
    name: "Linus Torvalds",
    email: "linus@nitrobrain.dev",
    role: "Viewer",
    status: "offline",
    statusLabel: "Offline",
  },
];

const roleTone = (role: TeamMember["role"]) => {
  if (role === "Owner") return "primary" as const;
  if (role === "Admin") return "info" as const;
  if (role === "Member") return "success" as const;
  return "neutral" as const;
};

export function TeamMembersPreview({ compact = false }: TeamMembersPreviewProps) {
  const [query, setQuery] = useState("");

  const term = query.trim().toLowerCase();
  const visibleMembers = term
    ? teamMembers.filter((member) =>
        [member.name, member.email, member.role, member.statusLabel]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
    : teamMembers;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Team members</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Manage who can access this workspace and what they can do.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button size="sm">
            <span className="inline-flex items-center gap-1.5">
              <UserPlus className="h-3.5 w-3.5" />
              Invite
            </span>
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search members..."
          clearable
          className="sm:max-w-xs"
        />
        <Badge variant="neutral" size="sm">
          {visibleMembers.length} of {teamMembers.length} members
        </Badge>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {visibleMembers.length === 0 ? (
          <EmptyState
            title="No members found"
            description="Try a different name, email or role."
            icon={<Search className="h-5 w-5" />}
          />
        ) : (
          <div className="divide-y divide-line">
            {visibleMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-3 px-3 py-2.5">
                <Avatar name={member.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-fg">{member.name}</p>
                  {!compact && (
                    <p className="truncate text-[10px] text-fg-subtle">{member.email}</p>
                  )}
                </div>
                <StatusDot variant={member.status} />
                <Badge variant={roleTone(member.role)} size="sm">
                  {member.role}
                </Badge>
                {!compact && (
                  <IconButton
                    icon={<MoreHorizontal className="h-3.5 w-3.5" />}
                    label={`Options for ${member.name}`}
                    size="sm"
                    variant="default"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2">
          <div className="flex items-center gap-2">
            <Badge variant="warning" size="sm">
              2 pending
            </Badge>
            <span className="text-[10px] text-fg-muted">Invitations waiting to be accepted.</span>
          </div>
          <Button size="sm" appearance="outlined" variant="secondary">
            Resend invites
          </Button>
        </div>
      )}
    </div>
  );
}
