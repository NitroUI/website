import React from "react";
import { ToastProvider, useToast, Button } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

const variants = ["default", "success", "error", "warning", "info"] as const;

function ToastButtons() {
  const { toast, dismissAll } = useToast();
  return (
    <>
      {variants.map((v) => (
        <Button
          key={v}
          appearance="outlined"
          variant="primary"
          onClick={() => toast({ title: `${v} toast`, description: "Triggered from the docs playground.", variant: v })}
        >
          {v}
        </Button>
      ))}
      <Button
        onClick={() =>
          toast({
            title: "File deleted",
            variant: "warning",
            action: { label: "Undo", onClick: () => toast({ title: "Restored", variant: "success" }) },
          })
        }
      >
        With action
      </Button>
      <Button appearance="outlined" variant="danger" onClick={dismissAll}>
        Dismiss all
      </Button>
    </>
  );
}

function ToastDemo() {

  return (
    <ToastProvider position="bottom-right">
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Variants and actions</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <ToastButtons />
        </div>
      </div>
    </div>
    </ToastProvider>
  );
}

export default function ToastPage() {
  const item = {
    name: "Toast",
    description: "Transient notifications via ToastProvider and the useToast hook, with variants, actions and positions.",
    props: [
      { name: "position", type: "'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center'", default: "\u2014", description: "ToastProvider: stack position" },
      { name: "maxToasts", type: "number", default: "\u2014", description: "ToastProvider: max visible" },
      { name: "title", type: "string", default: "\u2014", description: "toast(): heading" },
      { name: "description", type: "string", default: "\u2014", description: "toast(): body text" },
      { name: "variant", type: "'default' | 'success' | 'error' | 'warning' | 'info'", default: "'default'", description: "toast(): accent" },
      { name: "duration", type: "number", default: "\u2014", description: "toast(): auto-dismiss ms" },
      { name: "action", type: "{ label: string; onClick: () => void }", default: "\u2014", description: "toast(): action button" },
      { name: "dismiss / dismissAll", type: "(id?) => void", default: "\u2014", description: "useToast(): close toasts" },
    ],
    code: "import { ToastProvider, useToast, Button } from \"@nitrobrain/ui\";\n\nfunction SaveButton() {\n  const { toast } = useToast();\n  return (\n    <Button onClick={() => toast({ title: \"Saved\", description: \"Changes stored.\", variant: \"success\" })}>\n      Save\n    </Button>\n  );\n}\n\nexport default function Example() {\n  return (\n    <ToastProvider position=\"bottom-right\">\n      <SaveButton />\n    </ToastProvider>\n  );\n}",
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={() => <ToastDemo />}
    />
  );
}
