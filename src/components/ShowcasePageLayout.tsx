import React, { useState } from "react";
import { InfoCard, Panel, CodeSnippet, SimpleTable } from "@nitrobrain/ui";

export interface ComponentPropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
  [key: string]: React.ReactNode;
}

export type ShowcaseStateUpdater<T = Record<string, unknown>> =
  | Partial<T>
  | ((prevState: T) => Partial<T>);

export interface ShowcasePageLayoutProps<
  T extends Record<string, unknown> = Record<string, unknown>
> {
  name: string;
  description: string;
  props?: ComponentPropDoc[];
  code: string;
  renderDemo: (
    state: T,
    setState: (updater: ShowcaseStateUpdater<T>) => void
  ) => React.ReactNode;
  initialState?: T;
}

interface SandboxWrapperProps<T extends Record<string, unknown>> {
  initialState?: T;
  render: (
    state: T,
    setState: (updater: ShowcaseStateUpdater<T>) => void
  ) => React.ReactNode;
}

function SandboxWrapper<T extends Record<string, unknown>>({
  initialState = {} as T,
  render,
}: SandboxWrapperProps<T>) {
  const [state, setState] = useState<T>(initialState);
  const updateState = (updater: ShowcaseStateUpdater<T>) => {
    setState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      return { ...prev, ...next };
    });
  };
  return <div className="space-y-4">{render(state, updateState)}</div>;
}

const propColumns: Array<{ key: keyof ComponentPropDoc; header: string }> = [
  { key: "name", header: "Property" },
  { key: "type", header: "Type" },
  { key: "default", header: "Default" },
  { key: "description", header: "Description" },
];

function ShowcasePageLayout<
  T extends Record<string, unknown> = Record<string, unknown>
>({
  name,
  description,
  props = [],
  code,
  renderDemo,
  initialState = {
    inputText: "NitroUI is awesome",
    inputPassword: "super-secret-password",
    inputFilled: "Filled style",
    listGroupSelection: "alpha",
    navbarSelection: "features",
    navbarSearch: "",
    sidebarItem: "dash",
    bottomSelection: "home",
    activeSegment: "week",
    currentPage: 1,
    activeStep: 0,
    switchVal: true,
    dialAction: "None",
    modalOpen: false,
    chipTags: ["Design", "Motion", "Systems"],
  } as unknown as T,
}: ShowcasePageLayoutProps<T>) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <InfoCard title={name} description={description} />

      <Panel
        title="Import"
        description="Import the component directly from the @nitrobrain/ui package."
      >
        <CodeSnippet
          language="typescript"
          code={`import { ${name} } from "@nitrobrain/ui";`}
        />
      </Panel>

      <Panel
        title="Live Playground"
        description="Interact with the live component variants, sizes, and states."
      >
        <div className="p-6 border border-slate-100 rounded-2xl bg-white/50 backdrop-blur">
          <SandboxWrapper initialState={initialState} render={renderDemo} />
        </div>
      </Panel>

      {props && props.length > 0 && (
        <Panel
          title="Properties Reference"
          description="The full TypeScript API parameters supported by this component."
        >
          <SimpleTable columns={propColumns} rows={props} />
        </Panel>
      )}

      {code && (
        <Panel
          title="Usage Example"
          description="Example JSX code demonstrating how to render and configure the component."
        >
          <CodeSnippet language="tsx" code={code} />
        </Panel>
      )}
    </div>
  );
}

export default ShowcasePageLayout;
