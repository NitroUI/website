import { useState } from "react";
import { Badge, Button, Checkbox, Divider, Form, FormActions, FormGroup, FormLabel, Input, Panel, Select, Textarea } from "@nitrobrain/ui";
import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import { clsx as cx } from "clsx";

export interface ContactFormPreviewProps {
  compact?: boolean;
}

const topicOptions = [
  { id: "sales", label: "Sales & pricing" },
  { id: "support", label: "Product support" },
  { id: "partnership", label: "Partnership" },
  { id: "other", label: "Something else" },
];

export function ContactFormPreview({ compact = false }: ContactFormPreviewProps) {
  const [name, setName] = useState("Ada Lovelace");
  const [email, setEmail] = useState("ada@nitrobrain.dev");
  const [message, setMessage] = useState("We would like to roll NitroUI out across our product team.");
  const [consent, setConsent] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Talk to our team</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Tell us what you are building and we will get back within one business day.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge variant="info" size="sm">
            Usually replies in 4h
          </Badge>
        </div>
      </div>

      <div className={cx("grid min-w-0 gap-3", compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px]")}>
        <Panel>
          <Form
            onSubmit={(event) => {
              event.preventDefault();
            }}
            className="space-y-3"
          >
            {compact ? (
              <>
                <FormGroup>
                  <FormLabel required>Full name</FormLabel>
                  <Input value={name} onChange={(event) => setName(event.target.value)} />
                </FormGroup>
                <FormGroup>
                  <FormLabel required>Work email</FormLabel>
                  <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
                </FormGroup>
              </>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormGroup>
                  <FormLabel required>Full name</FormLabel>
                  <Input value={name} onChange={(event) => setName(event.target.value)} />
                </FormGroup>
                <FormGroup>
                  <FormLabel required>Work email</FormLabel>
                  <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
                </FormGroup>
              </div>
            )}

            <FormGroup>
              <FormLabel>Company</FormLabel>
              <Input placeholder="Nitro Labs" />
            </FormGroup>

            <FormGroup>
              <FormLabel>What can we help with?</FormLabel>
              <Select
                options={topicOptions}
                defaultOptionId="sales"
                placement="bottom"
                className="w-full"
              />
            </FormGroup>

            <FormGroup>
              <FormLabel required>Message</FormLabel>
              <Textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={3}
                resize="none"
              />
            </FormGroup>

            <Checkbox
              label="Send me occasional product updates"
              checked={consent}
              onChange={setConsent}
              size="sm"
            />

            <FormActions align="right">
              <Button type="submit">
                <span className="inline-flex items-center gap-2">
                  Send message
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Button>
            </FormActions>
          </Form>
        </Panel>

        {!compact && (
          <div className="space-y-2">
            <Panel className="[&>div:last-child]:space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-inset text-fg-muted">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-fg">Email us</p>
                  <p className="text-[10px] text-fg-subtle">hello@nitrobrain.dev</p>
                </div>
              </div>
              <Divider />
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-inset text-fg-muted">
                  <MessageSquare className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-fg">Live chat</p>
                  <p className="text-[10px] text-fg-subtle">Mon–Fri, 9am–6pm CET</p>
                </div>
              </div>
            </Panel>
            <Panel className="[&>div:last-child]:space-y-1">
              <p className="text-[11px] font-medium text-fg">Need a custom plan?</p>
              <p className="text-[10px] leading-4 text-fg-muted">
                Enterprise teams get onboarding, SSO and a dedicated channel.
              </p>
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}
