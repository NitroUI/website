import { Avatar, Divider } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6 bg-surface p-6 border rounded-xl border-line">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-fg-muted">Avatar Shapes (Circle, Rounded, Square)</p>
            <div className="flex gap-4 items-center">
              <Avatar name="Grace Hopper" shape="circle" />
              <Avatar name="Grace Hopper" shape="rounded" />
              <Avatar name="Grace Hopper" shape="square" />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-fg-muted">Avatar Sizes (Small, Medium, Large)</p>
            <div className="flex gap-4 items-center">
              <Avatar name="Alan Turing" size="sm" />
              <Avatar name="Alan Turing" size="md" />
              <Avatar name="Alan Turing" size="lg" />
            </div>
          </div>
        </div>

        <Divider label="With Image Sources" />

        <div className="flex gap-4 items-center">
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="sm" />
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="md" />
          <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="lg" />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
