import { useState } from "react";
import { Avatar, Badge, Button, Input, StatusDot } from "@nitrobrain/ui";
import { MoreHorizontal, Plus, Send } from "lucide-react";
import { clsx as cx } from "clsx";

export interface MessagesPreviewProps {
  compact?: boolean;
}

type Conversation = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread: number;
  online: boolean;
};

const conversations: Conversation[] = [
  { id: "c1", name: "Grace Hopper", preview: "The billing portal is ready for review.", time: "12m", unread: 2, online: true },
  { id: "c2", name: "Design systems", preview: "Ada shared a new token proposal.", time: "1h", unread: 0, online: true },
  { id: "c3", name: "Alan Turing", preview: "I pushed the export fix.", time: "3h", unread: 0, online: false },
  { id: "c4", name: "Katherine Johnson", preview: "Can we move the review to Friday?", time: "1d", unread: 1, online: false },
];

type ChatMessage = { id: string; from: "me" | "them"; text: string; time: string };

const initialThreads: Record<string, ChatMessage[]> = {
  c1: [
    { id: "c1-msg1", from: "them", text: "Hey! The new checkout flow is looking sharp.", time: "11:42" },
    { id: "c1-msg2", from: "me", text: "Thanks. I tightened the order summary and payment states.", time: "11:44" },
    { id: "c1-msg3", from: "them", text: "Nice. Can you push the empty state for the invoice list too?", time: "11:45" },
    { id: "c1-msg4", from: "me", text: "Already in the branch. I will tag you when it is up.", time: "11:47" },
  ],
  c2: [
    { id: "c2-msg1", from: "them", text: "I shared a token proposal for the new spacing scale.", time: "10:18" },
    { id: "c2-msg2", from: "me", text: "Reviewing now — the density changes look promising.", time: "10:24" },
  ],
  c3: [
    { id: "c3-msg1", from: "them", text: "I pushed the export fix to the release branch.", time: "09:02" },
  ],
  c4: [
    { id: "c4-msg1", from: "them", text: "Can we move the review to Friday afternoon?", time: "Yesterday" },
    { id: "c4-msg2", from: "me", text: "Friday works. I will send an updated invite.", time: "Yesterday" },
  ],
};

export function MessagesPreview({ compact = false }: MessagesPreviewProps) {
  const [activeId, setActiveId] = useState("c1");
  const [draft, setDraft] = useState("");
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>(initialThreads);

  const activeConversation = conversations.find((item) => item.id === activeId) ?? conversations[0];
  const messages = threads[activeId] ?? [];

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setThreads((current) => ({
      ...current,
      [activeId]: [
        ...(current[activeId] ?? []),
        { id: `${activeId}-msg-${(current[activeId]?.length ?? 0) + 1}`, from: "me", text, time: "Now" },
      ],
    }));
    setDraft("");
  };

  return (
    <div
      className={cx(
        "overflow-hidden rounded-xl border border-line bg-surface",
        compact ? "block" : "block lg:grid lg:grid-cols-[220px_minmax(0,1fr)]"
      )}
    >
      {!compact && (
        <div className="hidden border-r border-line bg-inset/50 lg:block">
          <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
            <span className="text-xs font-medium text-fg">Messages</span>
            <Button size="sm" appearance="outlined" variant="secondary">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="divide-y divide-line">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setActiveId(conversation.id)}
                className={cx(
                  "flex w-full items-start gap-2 px-3 py-2.5 text-left transition-colors hover:bg-overlay/[0.03]",
                  conversation.id === activeId && "bg-overlay/[0.04]"
                )}
              >
                <Avatar name={conversation.name} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-1">
                    <span className="truncate text-[10px] font-medium text-fg">{conversation.name}</span>
                    <span className="shrink-0 text-[9px] text-fg-subtle">{conversation.time}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-[9px] text-fg-muted">
                    {conversation.preview}
                  </span>
                </span>
                {conversation.unread > 0 && (
                  <Badge variant="primary" size="sm" rounded>
                    {conversation.unread}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar name={activeConversation.name} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-fg">{activeConversation.name}</p>
              <StatusDot
                variant={activeConversation.online ? "online" : "offline"}
                label={activeConversation.online ? "Online" : "Offline"}
              />
            </div>
          </div>
          <Button size="sm" appearance="outlined" variant="secondary">
            <MoreHorizontal className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="max-h-[220px] space-y-2 overflow-y-auto p-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cx("flex", message.from === "me" ? "justify-end" : "justify-start")}
            >
              <div
                className={cx(
                  "max-w-[85%] rounded-xl px-2.5 py-1.5 text-[10px] leading-4",
                  message.from === "me"
                    ? "bg-primary text-primary-fg"
                    : "border border-line bg-inset text-fg-soft"
                )}
              >
                {message.text}
                <span
                  className={cx(
                    "mt-0.5 block text-[8px]",
                    message.from === "me" ? "text-primary-fg/70" : "text-fg-subtle"
                  )}
                >
                  {message.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-line p-2">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Write a message..."
            className="min-w-0 flex-1"
          />
          <Button size="sm" onClick={send} disabled={!draft.trim()}>
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
