import { useState } from "react";
import { Form, FormSection, FormRow, FormGroup, FormLabel, FormDescription, FormMessage, FormActions, Input, Textarea, Checkbox, Button } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

function FormDemo() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Profile form</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <FormSection title="Profile" description="Public information about you.">
              <FormRow columns={2}>
                <FormGroup>
                  <FormLabel required>First name</FormLabel>
                  <Input placeholder="Ada" value={name} onChange={(e) => setName(e.target.value)} />
                  {submitted && !name && <FormMessage variant="error">First name is required.</FormMessage>}
                </FormGroup>
                <FormGroup>
                  <FormLabel optional>Last name</FormLabel>
                  <Input placeholder="Lovelace" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </FormGroup>
              </FormRow>
              <FormGroup>
                <FormLabel>Bio</FormLabel>
                <FormDescription>A short introduction.</FormDescription>
                <Textarea placeholder="Hello…" />
              </FormGroup>
              <Checkbox label="Subscribe to updates" checked={subscribed} onChange={setSubscribed} />
              {submitted && name && <FormMessage variant="success">Saved, {name}!</FormMessage>}
            </FormSection>
            <FormActions align="between">
              <Button
                type="button"
                appearance="outlined"
                variant="primary"
                onClick={() => {
                  setName("");
                  setSubmitted(false);
                }}
              >
                Reset
              </Button>
              <Button type="submit">Save</Button>
            </FormActions>
          </Form>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Filled, small, disabled</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Form variant="filled" size="sm" disabled>
            <FormGroup>
              <FormLabel>Email</FormLabel>
              <Input placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormGroup>
          </Form>
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <FormDemo />;

  return <DemoSandbox render={renderDemo} />;
}
