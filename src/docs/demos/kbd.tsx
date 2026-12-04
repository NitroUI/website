import { Kbd, KbdGroup } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

function KbdDemo() {

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Variants</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["outline", "subtle", "solid", "ghost"] as const).map((v) => (
            <Kbd key={v} variant={v} keys={["cmd", "k"]} />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Sizes</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          {(["xs", "sm", "md", "lg"] as const).map((s) => (
            <Kbd key={s} size={s} keys="enter" />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Groups with separator</p>
        <div className="flex flex-wrap gap-4 items-center bg-surface p-4 border border-line rounded-xl">
          <KbdGroup separator="+">
            <Kbd keys="cmd" />
            <Kbd keys="shift" />
            <Kbd>P</Kbd>
          </KbdGroup>
          <KbdGroup separator="then">
            <Kbd>G</Kbd>
            <Kbd>H</Kbd>
          </KbdGroup>
          <Kbd keys={["up", "down", "left", "right"]} />
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <KbdDemo />;

  return <DemoSandbox render={renderDemo} />;
}
