import { Popover, Button } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

function PopoverDemo() {

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Placements (click)</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["top", "bottom", "left", "right"] as const).map((p) => (
            <Popover key={p}>
              <Popover.Trigger>
                <Button appearance="outlined" variant="primary">{p}</Button>
              </Popover.Trigger>
              <Popover.Content placement={p}>
                <p className="text-sm text-fg-muted">Placed {p}.</p>
              </Popover.Content>
            </Popover>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Hover trigger</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <Popover trigger="hover">
            <Popover.Trigger>
              <Button>Hover me</Button>
            </Popover.Trigger>
            <Popover.Content placement="right">
              <p className="text-sm text-fg-muted">Opens on hover.</p>
            </Popover.Content>
          </Popover>
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <PopoverDemo />;

  return <DemoSandbox render={renderDemo} />;
}
