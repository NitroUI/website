import { useState } from "react";
import { Alert, Button, Form, FormGroup, FormLabel, Input } from "@nitrobrain/ui";
import { ArrowLeft, KeyRound } from "lucide-react";
import { clsx as cx } from "clsx";

export interface ResetPasswordPreviewProps {
  compact?: boolean;
}

export function ResetPasswordPreview({ compact = false }: ResetPasswordPreviewProps) {
  const [email, setEmail] = useState("ada@nitrobrain.dev");
  const [sent, setSent] = useState(false);

  return (
    <div className={cx("mx-auto w-full space-y-4", compact ? "max-w-full" : "max-w-sm")}>
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-fg-muted">
          <KeyRound className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-medium tracking-tight text-fg">Reset your password</h3>
          <p className="mt-1 text-[11px] leading-4 text-fg-muted">
            Enter your account email and we will send a reset link.
          </p>
        </div>
      </div>

      {sent ? (
        <Alert variant="success" title="Check your inbox">
          A reset link is on its way to <span className="font-medium text-fg">{email}</span>. The link
          expires in 30 minutes.
        </Alert>
      ) : (
        <Form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
          className="space-y-3"
        >
          <FormGroup>
            <FormLabel required>Email</FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
            />
          </FormGroup>
          <Button type="submit" fullWidth>
            Send reset link
          </Button>
        </Form>
      )}

      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => setSent(false)}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to sign in
        </button>
        {!compact && (
          <p className="text-center text-[10px] text-fg-subtle">
            Need help? Contact support@nitrobrain.dev
          </p>
        )}
      </div>
    </div>
  );
}
