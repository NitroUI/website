import { useState } from "react";
import { Button, Checkbox, Divider, Form, FormGroup, FormLabel, Input } from "@nitrobrain/ui";
import { ArrowRight, Chrome, Github, UserPlus } from "lucide-react";
import { clsx as cx } from "clsx";

export interface SignUpPreviewProps {
  compact?: boolean;
}

export function SignUpPreview({ compact = false }: SignUpPreviewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("nitro-ui-2026");
  const [terms, setTerms] = useState(true);

  return (
    <div className={cx("mx-auto w-full space-y-4", compact ? "max-w-full" : "max-w-sm")}>
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-primary-hi to-primary text-primary-fg shadow-highlight">
          <UserPlus className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-medium tracking-tight text-fg">Create your account</h3>
          <p className="mt-1 text-[11px] leading-4 text-fg-muted">
            Start building with NitroUI in a couple of minutes.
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
          <FormLabel required>Full name</FormLabel>
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ada Lovelace"
          />
        </FormGroup>
        <FormGroup>
          <FormLabel required>Work email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
          />
        </FormGroup>
        <FormGroup>
          <FormLabel required>Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
          />
        </FormGroup>

        <div className="space-y-1">
          <div className="grid grid-cols-3 gap-1">
            <span className="h-1 rounded-full bg-success" />
            <span className="h-1 rounded-full bg-success" />
            <span className="h-1 rounded-full bg-line" />
          </div>
          <p className="text-[10px] text-fg-subtle">Strong password</p>
        </div>

        <Checkbox
          label="I agree to the terms and privacy policy"
          checked={terms}
          onChange={setTerms}
          size="sm"
        />

        <Button type="submit" fullWidth>
          <span className="inline-flex items-center gap-2">
            Create account
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Button>
      </Form>

      <Divider label="or sign up with" />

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
        Already have an account?{" "}
        <button type="button" className="font-medium text-primary hover:underline">
          Sign in
        </button>
      </p>
    </div>
  );
}
