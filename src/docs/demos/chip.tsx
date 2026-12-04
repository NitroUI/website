import { Button, Chip } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
      const tags = state.chipTags ?? ["React", "TypeScript", "Tailwind", "CSS", "Vite", "NextJS"];
      return (
        <div className="space-y-4 bg-surface p-6 border rounded-xl border-line">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Simple Static Tags List (onRemove omitted)</p>
            <div className="flex flex-wrap gap-2">
              <Chip label="Client Build" />
              <Chip label="Peer Dependency" />
              <Chip label="Webpack" />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-3">Interactive Removable Tags Sandbox</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag: string) => (
                <Chip key={tag} label={tag} onRemove={() => setState({ chipTags: tags.filter((t: string) => t !== tag) })} />
              ))}
            </div>
            {tags.length === 0 && (
              <Button size="sm" className="mt-4 animate-pulse" onClick={() => setState({ chipTags: ["React", "TypeScript", "Tailwind", "CSS", "Vite", "NextJS"] })}>Reset Tags Sandbox</Button>
            )}
          </div>
        </div>
      );
    };

  return <DemoSandbox render={renderDemo} />;
}
