import { useState } from "react";
import { Badge, Button, Checkbox, Form, FormActions, FormGroup, FormLabel, Input, Panel, ProgressBar, Radio, RadioGroup, Select, Stepper } from "@nitrobrain/ui";
import { Check } from "lucide-react";
import { clsx as cx } from "clsx";

export interface OnboardingPreviewProps {
  compact?: boolean;
}

const onboardingSteps = [
  { id: "workspace", label: "Workspace" },
  { id: "plan", label: "Plan" },
  { id: "invite", label: "Invite" },
];

const teamSizeOptions = [
  { id: "solo", label: "Just me" },
  { id: "small", label: "2–10 people" },
  { id: "medium", label: "11–50 people" },
  { id: "large", label: "51+ people" },
];

export function OnboardingPreview({ compact = false }: OnboardingPreviewProps) {
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState("pro");
  const [invite, setInvite] = useState("grace@nitrobrain.dev");
  const [workspaceName, setWorkspaceName] = useState("Nitro Labs");

  const stepTitle =
    step === 0
      ? "Name your workspace"
      : step === 1
        ? "Choose the right plan"
        : "Invite your teammates";

  const progressItems = [
    { label: "Workspace created" },
    { label: "Choose a plan" },
    { label: "Invite teammates" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Set up your workspace</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Three quick steps and your team is ready to ship.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge variant="info" size="sm">
            Step {step + 1} of 3
          </Badge>
        </div>
      </div>

      <Stepper items={onboardingSteps} activeStep={step} />

      <div className={cx("grid min-w-0 gap-3", compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px]")}>
        <Panel className="[&>div:last-child]:space-y-3">
          <div>
            <p className="text-xs font-medium text-fg">{stepTitle}</p>
            <p className="mt-0.5 text-[10px] text-fg-subtle">You can change this later in settings.</p>
          </div>

          <Form
            onSubmit={(event) => {
              event.preventDefault();
            }}
            className="space-y-3"
          >
            {step === 0 && (
              <>
                <FormGroup>
                  <FormLabel required>Workspace name</FormLabel>
                  <Input
                    value={workspaceName}
                    onChange={(event) => setWorkspaceName(event.target.value)}
                  />
                </FormGroup>
                <FormGroup>
                  <FormLabel>Team size</FormLabel>
                  <Select
                    options={teamSizeOptions}
                    defaultOptionId="small"
                    placement="bottom"
                    className="w-full"
                  />
                </FormGroup>
              </>
            )}

            {step === 1 && (
              <RadioGroup name="onboarding-plan" value={plan} onChange={setPlan}>
                <Radio value="starter" label="Starter" description="Free for side projects" />
                <Radio value="pro" label="Pro" description="$29 per seat / month" />
                <Radio value="enterprise" label="Enterprise" description="SSO, audit log and support" />
              </RadioGroup>
            )}

            {step === 2 && (
              <>
                <FormGroup>
                  <FormLabel>Invite by email</FormLabel>
                  <Input
                    type="email"
                    value={invite}
                    onChange={(event) => setInvite(event.target.value)}
                    placeholder="teammate@company.com"
                  />
                </FormGroup>
                <Checkbox label="Send a welcome message with setup tips" size="sm" checked />
              </>
            )}

            <FormActions align="between">
              <Button
                type="button"
                size="sm"
                appearance="outlined"
                variant="secondary"
                disabled={step === 0}
                onClick={() => setStep((current) => Math.max(0, current - 1))}
              >
                Back
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => setStep((current) => Math.min(2, current + 1))}
              >
                {step === 2 ? "Finish setup" : "Continue"}
              </Button>
            </FormActions>
          </Form>
        </Panel>

        {!compact && (
          <div className="space-y-2">
            <Panel className="[&>div:last-child]:space-y-3">
              <p className="text-xs font-medium text-fg">Setup progress</p>
              <ProgressBar value={(step / 3) * 100} variant="success" showLabel />
              <div className="space-y-2">
                {progressItems.map((item, index) => {
                  const done = index < step;
                  return (
                    <div key={item.label} className="flex items-center gap-2 text-[10px]">
                      <span
                        className={cx(
                          "flex h-4 w-4 items-center justify-center rounded-full border",
                          done
                            ? "border-success/40 bg-success/15 text-success"
                            : "border-line text-fg-faint"
                        )}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span className={done ? "text-fg-soft" : "text-fg-muted"}>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </Panel>
            <Panel className="[&>div:last-child]:space-y-1">
              <p className="text-[11px] font-medium text-fg">Need a hand?</p>
              <p className="text-[10px] leading-4 text-fg-muted">
                Book a 20-minute onboarding call with the team.
              </p>
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}
