import { useState } from "react";
import { Badge, Button, Checkbox, Divider, Form, FormGroup, FormLabel, Input, Panel } from "@nitrobrain/ui";
import { CreditCard, Lock } from "lucide-react";
import { clsx as cx } from "clsx";

export interface CheckoutPreviewProps {
  compact?: boolean;
}

const summaryItems = [
  { id: "s1", name: "NitroUI Pro", detail: "12 seats · annual", price: "$348.00" },
  { id: "s2", name: "Design system audit", detail: "One-time service", price: "$640.00" },
  { id: "s3", name: "Priority support", detail: "3 months", price: "$252.00" },
];

export function CheckoutPreview({ compact = false }: CheckoutPreviewProps) {
  const [billingSame, setBillingSame] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-tight text-fg">Checkout</h3>
          <p className="mt-0.5 text-[11px] leading-4 text-fg-muted">
            Complete your order securely in one step.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge variant="success" size="sm">
            <span className="inline-flex items-center gap-1">
              <Lock className="h-3 w-3" />
              Secure
            </span>
          </Badge>
        </div>
      </div>

      <div className={cx("grid min-w-0 gap-3", compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px]")}>
        <Panel className="[&>div:last-child]:space-y-3">
          <Form
            onSubmit={(event) => {
              event.preventDefault();
            }}
            className="space-y-3"
          >
            <div>
              <p className="text-xs font-medium text-fg">Contact</p>
              <p className="text-[10px] text-fg-subtle">We will send the receipt here.</p>
            </div>
            <FormGroup>
              <FormLabel required>Email</FormLabel>
              <Input type="email" placeholder="ada@nitrobrain.dev" />
            </FormGroup>

            <Divider />

            <div>
              <p className="text-xs font-medium text-fg">Shipping address</p>
              <p className="text-[10px] text-fg-subtle">Where should we send the license?</p>
            </div>
            <div className={cx("grid gap-2", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
              <FormGroup>
                <FormLabel required>First name</FormLabel>
                <Input placeholder="Ada" />
              </FormGroup>
              <FormGroup>
                <FormLabel>Last name</FormLabel>
                <Input placeholder="Lovelace" />
              </FormGroup>
            </div>
            <FormGroup>
              <FormLabel required>Address</FormLabel>
              <Input placeholder="18 Orchard Street" />
            </FormGroup>
            <div className={cx("grid gap-2", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3")}>
              <FormGroup>
                <FormLabel required>City</FormLabel>
                <Input placeholder="London" />
              </FormGroup>
              <FormGroup>
                <FormLabel required>Postal code</FormLabel>
                <Input placeholder="W1K 3QT" />
              </FormGroup>
              <FormGroup>
                <FormLabel required>Country</FormLabel>
                <Input placeholder="United Kingdom" />
              </FormGroup>
            </div>

            <Divider />

            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-fg">Payment</p>
                <p className="text-[10px] text-fg-subtle">All transactions are encrypted.</p>
              </div>
              <CreditCard className="h-4 w-4 text-fg-subtle" />
            </div>
            <FormGroup>
              <FormLabel required>Card number</FormLabel>
              <Input placeholder="4242 4242 4242 4242" />
            </FormGroup>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <FormGroup>
                <FormLabel required>Expiry</FormLabel>
                <Input placeholder="MM / YY" />
              </FormGroup>
              <FormGroup>
                <FormLabel required>CVC</FormLabel>
                <Input placeholder="123" />
              </FormGroup>
            </div>

            <Checkbox
              label="Billing address is the same as shipping"
              checked={billingSame}
              onChange={setBillingSame}
              size="sm"
            />
          </Form>
        </Panel>

        <Panel className="[&>div:last-child]:space-y-3">
          <p className="text-xs font-medium text-fg">Order summary</p>
          <div className="space-y-3">
            {summaryItems.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[11px] text-fg-soft">{item.name}</p>
                  <p className="truncate text-[10px] text-fg-subtle">{item.detail}</p>
                </div>
                <span className="shrink-0 text-[11px] text-fg-soft">{item.price}</span>
              </div>
            ))}
          </div>
          <Divider />
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-fg-muted">
              <span>Subtotal</span>
              <span>$1,240.00</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-fg-muted">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-1.5 text-[11px] font-medium text-fg">
              <span>Total</span>
              <span>$1,240.00</span>
            </div>
          </div>
          <Button fullWidth>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              Pay $1,240.00
            </span>
          </Button>
          <p className="text-center text-[10px] text-fg-subtle">
            By paying you agree to the terms of service.
          </p>
        </Panel>
      </div>
    </div>
  );
}
