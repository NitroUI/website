import { useState } from "react";
import { Button, Divider, Form, FormGroup, FormLabel, Input, ListGroup, Panel, SegmentedControl, Select, Switch } from "@nitrobrain/ui";
import { Check } from "lucide-react";
import { clsx as cx } from "clsx";

export interface SettingsPreviewProps {
  compact?: boolean;
}

const settingSections = [
  { id: "profile", label: "Profile", description: "Workspace identity" },
  { id: "notifications", label: "Notifications", description: "Email and in-app" },
  { id: "security", label: "Security", description: "Sessions and access" },
  { id: "billing", label: "Billing", description: "Plan and invoices" },
];

const timezoneOptions = [
  { id: "utc", label: "UTC (Coordinated Universal Time)" },
  { id: "cet", label: "CET (Central European Time)" },
  { id: "est", label: "EST (Eastern Standard Time)" },
  { id: "pst", label: "PST (Pacific Standard Time)" },
];

const sectionTitles: Record<string, string> = {
  profile: "Workspace profile",
  notifications: "Notification preferences",
  security: "Security and access",
  billing: "Billing details",
};

function SettingToggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-[11px] font-medium text-fg">{title}</p>
        <p className="text-[10px] leading-4 text-fg-muted">{description}</p>
      </div>
      <Switch checked={checked} onChange={onChange} size="sm" />
    </div>
  );
}

export function SettingsPreview({ compact = false }: SettingsPreviewProps) {
  const [active, setActive] = useState("profile");
  const [workspace, setWorkspace] = useState("Nitro Labs");
  const [digest, setDigest] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Workspace settings</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Manage your workspace identity, notifications and access.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button size="sm">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5" />
              Save changes
            </span>
          </Button>
        </div>
      </div>

      <div className={cx("grid min-w-0 gap-3", compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-[170px_minmax(0,1fr)]")}>
        {compact ? (
          <SegmentedControl
            items={settingSections.map(({ id, label }) => ({ id, label }))}
            value={active}
            onChange={setActive}
            className="flex-wrap"
          />
        ) : (
          <ListGroup items={settingSections} activeId={active} onSelect={setActive} />
        )}

        <Panel className="[&>div:last-child]:space-y-3">
          <div>
            <p className="text-xs font-medium text-fg">{sectionTitles[active]}</p>
            <p className="mt-0.5 text-[10px] text-fg-subtle">
              Changes apply to everyone in this workspace.
            </p>
          </div>

          {active === "profile" && (
            <Form
              onSubmit={(event) => {
                event.preventDefault();
              }}
              className="space-y-3"
            >
              <FormGroup>
                <FormLabel>Workspace name</FormLabel>
                <Input value={workspace} onChange={(event) => setWorkspace(event.target.value)} />
              </FormGroup>
              <FormGroup>
                <FormLabel>Timezone</FormLabel>
                <Select
                  options={timezoneOptions}
                  defaultOptionId="cet"
                  placement="bottom"
                  className="w-full"
                />
              </FormGroup>
            </Form>
          )}

          {active === "notifications" && (
            <div className="space-y-3">
              <SettingToggle
                title="Weekly digest"
                description="A Monday summary of workspace activity."
                checked={digest}
                onChange={setDigest}
              />
              <SettingToggle
                title="Product updates"
                description="Occasional notes about new components."
                checked={productUpdates}
                onChange={setProductUpdates}
              />
            </div>
          )}

          {active === "security" && (
            <div className="space-y-3">
              <SettingToggle
                title="Security alerts"
                description="Sign-in and permission changes."
                checked={securityAlerts}
                onChange={setSecurityAlerts}
              />
              <SettingToggle
                title="Require two-factor authentication"
                description="Every member must verify a second factor when signing in."
                checked={twoFactor}
                onChange={setTwoFactor}
              />
            </div>
          )}

          {active === "billing" && (
            <div className="space-y-2 rounded-lg border border-line bg-inset/50 p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-fg">Pro plan</p>
                  <p className="text-[10px] text-fg-muted">$29 per seat / month</p>
                </div>
                <span className="rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[9px] font-medium text-success">
                  Current
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-fg-muted">
                <span>Next invoice</span>
                <span>12 Dec 2026 · $348.00</span>
              </div>
              <Button size="sm" appearance="outlined" variant="secondary">
                Manage billing
              </Button>
            </div>
          )}

          <Divider />

          <div className="pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-danger/30 bg-danger/[0.04] px-3 py-2">
              <div>
                <p className="text-[11px] font-medium text-fg">Danger zone</p>
                <p className="text-[10px] text-fg-muted">Archive this workspace and revoke access.</p>
              </div>
              <Button size="sm" appearance="outlined" variant="danger">
                Archive workspace
              </Button>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
