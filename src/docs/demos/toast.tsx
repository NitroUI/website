import { ToastProvider, useToast, Button } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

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

export default function Demo() {
  const renderDemo = () => <ToastDemo />;

  return <DemoSandbox render={renderDemo} />;
}
