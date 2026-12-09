import { useState } from "react";
import { Badge, Button, Divider, SegmentedControl } from "@nitrobrain/ui";
import { ArrowRight, Check, FileText, Sparkles, Zap } from "lucide-react";
import { clsx as cx } from "clsx";

const billingItems = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly −20%" },
];

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "For side projects and early prototypes.",
    monthly: 0,
    yearly: 0,
    features: ["3 projects", "5 team members", "Community support"],
    icon: <Zap className="h-4 w-4" />,
  },
  {
    id: "pro",
    name: "Pro",
    description: "For product teams shipping every week.",
    monthly: 29,
    yearly: 23,
    features: ["Unlimited projects", "20 team members", "Priority support", "Custom themes"],
    icon: <Sparkles className="h-4 w-4" />,
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For organisations with advanced needs.",
    monthly: 79,
    yearly: 63,
    features: ["Unlimited members", "SSO and audit log", "Dedicated support", "SLA"],
    icon: <FileText className="h-4 w-4" />,
  },
];

export interface PricingPreviewProps {
  compact?: boolean;
}

export function PricingPreview({ compact = false }: PricingPreviewProps) {
  const [billing, setBilling] = useState("monthly");

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <div>
          <h3 className="text-base font-medium tracking-tight text-fg">Pricing that scales with you</h3>
          <p className="mt-1 text-[11px] leading-4 text-fg-muted">
            Start free, upgrade when your team grows. No hidden fees.
          </p>
        </div>
        <SegmentedControl items={billingItems} value={billing} onChange={setBilling} />
      </div>

      <div className={cx("grid gap-2", compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3")}>
        {plans.map((plan) => {
          const price = billing === "yearly" ? plan.yearly : plan.monthly;
          return (
            <div
              key={plan.id}
              className={cx(
                "flex flex-col rounded-xl border bg-surface p-3",
                plan.highlighted ? "border-primary/60 shadow-float" : "border-line"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cx(
                    "flex h-7 w-7 items-center justify-center rounded-lg border",
                    plan.highlighted
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-line bg-inset text-fg-muted"
                  )}
                >
                  {plan.icon}
                </span>
                {plan.highlighted && (
                  <Badge variant="primary" size="sm">
                    Popular
                  </Badge>
                )}
              </div>

              <p className="mt-2 text-xs font-medium text-fg">{plan.name}</p>
              {!compact && (
                <p className="mt-0.5 text-[10px] leading-4 text-fg-muted">{plan.description}</p>
              )}

              <div className="mt-2 flex items-end gap-1">
                <span className="text-lg font-medium tracking-tight text-fg">${price}</span>
                <span className="pb-0.5 text-[9px] text-fg-subtle">/ seat / mo</span>
              </div>

              {!compact && (
                <>
                  <Divider className="my-3" />
                  <ul className="space-y-1.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-1.5 text-[10px] text-fg-soft">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-success" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <Button
                size="sm"
                fullWidth
                className="mt-3"
                appearance={plan.highlighted ? "filled" : "outlined"}
                variant={plan.highlighted ? "primary" : "secondary"}
              >
                {compact ? (
                  "Choose"
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    {price === 0 ? "Start free" : "Choose plan"}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </Button>
            </div>
          );
        })}
      </div>

      {!compact && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] text-fg-subtle">
          <Badge variant="success" size="sm">
            14-day trial
          </Badge>
          <span>Cancel anytime</span>
          <span className="text-fg-faint">/</span>
          <span>No credit card required</span>
        </div>
      )}
    </div>
  );
}
