import React, { useState } from "react";

export type DemoStateUpdater<T = Record<string, unknown>> =
  | Partial<T>
  | ((prevState: T) => Partial<T>);

const defaultDemoState: Record<string, unknown> = {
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
};

export interface DemoSandboxProps<
  T extends Record<string, unknown> = Record<string, unknown>
> {
  initialState?: T;
  render: (
    state: T,
    setState: (updater: DemoStateUpdater<T>) => void
  ) => React.ReactNode;
}

/**
 * Hosts the local state used by interactive documentation demos. The state
 * shape mirrors the playground defaults used across the component docs, so
 * examples can opt in to controlled values without each page re-implementing
 * the same reducer.
 */
export function DemoSandbox<
  T extends Record<string, unknown> = Record<string, unknown>
>({ initialState, render }: DemoSandboxProps<T>) {
  const [state, setState] = useState<T>(
    () => ({ ...defaultDemoState, ...(initialState ?? {}) } as T)
  );

  const updateState = (updater: DemoStateUpdater<T>) => {
    setState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      return { ...prev, ...next };
    });
  };

  return <div className="space-y-4">{render(state, updateState)}</div>;
}

export default DemoSandbox;
