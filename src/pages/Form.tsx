import React, { useState } from "react";
import { Form, FormSection, FormRow, FormGroup, FormLabel, FormDescription, FormMessage, FormActions, Input, Textarea, Checkbox, Button } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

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

export default function FormPage() {
  const item = {
    name: "Form",
    description: "Composable form layout: sections, rows, labels, descriptions, messages and actions sharing size and variant.",
    props: [
      { name: "variant", type: "'default' | 'filled'", default: "'default'", description: "Form: control style via context" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Form: control size via context" },
      { name: "disabled", type: "boolean", default: "false", description: "Form: disable all controls" },
      { name: "title / description", type: "string", default: "\u2014", description: "FormSection: heading and helper" },
      { name: "columns", type: "2 | 3 | 4", default: "2", description: "FormRow: grid columns" },
      { name: "required / optional", type: "boolean", default: "\u2014", description: "FormLabel: indicator" },
      { name: "variant", type: "'error' | 'success' | 'warning' | 'info'", default: "\u2014", description: "FormMessage: tone" },
      { name: "align", type: "'left' | 'center' | 'right' | 'between'", default: "\u2014", description: "FormActions: button alignment" },
    ],
    code: "import { Form, FormSection, FormRow, FormGroup, FormLabel, FormMessage, FormActions, Input, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  return (\n    <Form onSubmit={(e) => e.preventDefault()}>\n      <FormSection title=\"Profile\" description=\"Public information.\">\n        <FormRow columns={2}>\n          <FormGroup>\n            <FormLabel required>First name</FormLabel>\n            <Input placeholder=\"Ada\" />\n          </FormGroup>\n          <FormGroup>\n            <FormLabel optional>Last name</FormLabel>\n            <Input placeholder=\"Lovelace\" />\n          </FormGroup>\n        </FormRow>\n        <FormMessage variant=\"info\">Shown on your profile.</FormMessage>\n      </FormSection>\n      <FormActions align=\"right\">\n        <Button type=\"submit\">Save</Button>\n      </FormActions>\n    </Form>\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <FormDemo />}
    />
  );
}
