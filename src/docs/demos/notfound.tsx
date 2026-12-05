import { NotFound } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state: Record<string, unknown>, setState: (next: Record<string, unknown>) => void) => (
      <div className="space-y-6">
        <div className="rounded-2xl border border-line bg-surface overflow-hidden">
          <NotFound
            fullScreen={false}
            code="404"
            title="Page not found"
            description="The page you are looking for might have been moved, renamed, or no longer exists."
            path="/components/unknown-page"
            onHome={() => setState({ notFoundAction: "Clicked Go home" })}
            onBack={() => setState({ notFoundAction: "Clicked Go back" })}
            links={[
              {
                label: "Overview",
                description: "Explore installation and theming guides.",
                onClick: () => setState({ notFoundAction: "Selected Overview link" }),
              },
              {
                label: "Components",
                description: "Browse the full component catalog.",
                onClick: () => setState({ notFoundAction: "Selected Components link" }),
              },
            ]}
          />
        </div>

        {Boolean(state.notFoundAction) && (
          <div className="text-xs text-fg-muted font-medium">
            Last interaction: <strong className="text-fg">{String(state.notFoundAction)}</strong>
          </div>
        )}
      </div>
    );

  return <DemoSandbox render={renderDemo} />;
}

