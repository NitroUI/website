import { useState } from "react";
import { Button, Checkbox, Divider, Form, FormGroup, FormLabel, Input } from "@nitrobrain/ui";
import { ArrowRight, Chrome, Github, Lock, ShieldCheck } from "lucide-react";
import { clsx as cx } from "clsx";

export interface SignInPreviewProps {
  compact?: boolean;
}

export function SignInPreview({ compact = false }: SignInPreviewProps) {
  const [email, setEmail] = useState("ada@nitrobrain.dev");
  const [password, setPassword] = useState("nitro-ui");
  const [remember, setRemember] = useState(true);

  return (
    <div className={cx("mx-auto w-full space-y-4", compact ? "max-w-full" : "max-w-sm")}>
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-primary-hi to-primary text-primary-fg shadow-highlight">
          <Lock className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-medium tracking-tight text-fg">Welcome back</h3>
          <p className="mt-1 text-[11px] leading-4 text-fg-muted">
            Sign in to your NitroUI workspace to continue.
          </p>
        </div>
      </div>

      <Form
        onSubmit={(event) => {
          event.preventDefault();
        }}
        className="space-y-3"
      >
        <FormGroup>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
          />
        </FormGroup>
        <FormGroup>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
          />
        </FormGroup>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Checkbox label="Remember me" checked={remember} onChange={setRemember} size="sm" />
          <button type="button" className="text-[11px] font-medium text-primary hover:underline">
            Forgot password?
          </button>
        </div>

        <Button type="submit" fullWidth>
          <span className="inline-flex items-center gap-2">
            Sign in
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Button>
      </Form>

      <Divider label="or continue with" />

      <div className="grid grid-cols-2 gap-2">
        <Button type="button" appearance="outlined" variant="secondary" size="sm" fullWidth>
          <span className="inline-flex items-center gap-1.5">
            <Github className="h-3.5 w-3.5" />
            GitHub
          </span>
        </Button>
        <Button type="button" appearance="outlined" variant="secondary" size="sm" fullWidth>
          <span className="inline-flex items-center gap-1.5">
            <Chrome className="h-3.5 w-3.5" />
            Google
          </span>
        </Button>
      </div>

      <p className="text-center text-[11px] text-fg-muted">
        New here?{" "}
        <button type="button" className="font-medium text-primary hover:underline">
          Create an account
        </button>
      </p>

      {!compact && (
        <div className="flex items-center justify-center gap-2 text-[10px] text-fg-subtle">
          <ShieldCheck className="h-3.5 w-3.5" />
          Protected by SSO and two-factor authentication
        </div>
      )}
    </div>
  );
}
