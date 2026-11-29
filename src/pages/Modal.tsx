import React from "react";
import {
  Alert,
  Button,
  Modal,
  Footer
} from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function ModalPage() {
  const item = {
    id: "modal",
    name: "Modal",
    description: "Popup block overlay block displaying alerts, confirmation dialogs, or configuration logs.",
    props: [
      { name: "isOpen", type: "boolean", default: "false", description: "Modal open visibility trigger" },
      { name: "onClose", type: "() => void", default: "—", description: "Close event callback" },
      { name: "title", type: "string", default: "—", description: "Header caption" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Modal layout size width scale" },
      { name: "footer", type: "React.ReactNode", default: "—", description: "Footer button slots" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Modal, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [isOpen, setIsOpen] = useState(false);\n\n  return (\n    <div>\n      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>\n\n      <Modal\n        isOpen={isOpen}\n        onClose={() => setIsOpen(false)}\n        title=\"Confirm Action\"\n        footer={\n          <div className=\"flex gap-2 justify-end\">\n            <Button appearance=\"outlined\" variant=\"secondary\" onClick={() => setIsOpen(false)}>\n              Cancel\n            </Button>\n            <Button variant=\"primary\" onClick={() => setIsOpen(false)}>\n              Confirm\n            </Button>\n          </div>\n        }\n      >\n        <p className=\"text-sm text-slate-600\">\n          This modal is fully accessible, handles escape dismissal, and mounts via React Portals.\n        </p>\n      </Modal>\n    </div>\n  );\n}",
    renderDemo: (state, setState) => (
      <div className="space-y-6">
        <p className="text-xs font-semibold text-fg-muted mb-2">Modal Sizes Simulator</p>
        <div className="flex flex-wrap gap-4 items-center justify-center bg-surface p-6 border rounded-xl border-line">
          <Button onClick={() => setState({ modalOpenSm: true })}>Open Small (sm)</Button>
          <Button onClick={() => setState({ modalOpenMd: true })}>Open Medium (md)</Button>
          <Button onClick={() => setState({ modalOpenLg: true })}>Open Large (lg)</Button>
        </div>

        <Modal
          size="sm"
          isOpen={state.modalOpenSm || false}
          onClose={() => setState({ modalOpenSm: false })}
          title="Small Modal Window"
          footer={<Button size="sm" onClick={() => setState({ modalOpenSm: false })}>Close</Button>}
        >
          <p className="text-sm text-fg-muted">Perfect for quick alerts, error notifications, or single binary parameters confirmation.</p>
        </Modal>

        <Modal
          size="md"
          isOpen={state.modalOpenMd || false}
          onClose={() => setState({ modalOpenMd: false })}
          title="Medium Modal Window (Default)"
          footer={
            <div className="flex gap-2 justify-end">
              <Button size="sm" variant="secondary" appearance="outlined" onClick={() => setState({ modalOpenMd: false })}>Cancel</Button>
              <Button size="sm" onClick={() => setState({ modalOpenMd: false })}>Proceed</Button>
            </div>
          }
        >
          <p className="text-sm text-fg-muted">Standard width size configuration suited for detail review sheets or basic inputs configuration panels.</p>
        </Modal>

        <Modal
          size="lg"
          isOpen={state.modalOpenLg || false}
          onClose={() => setState({ modalOpenLg: false })}
          title="Large Modal Window"
          footer={<Button size="sm" variant="danger" onClick={() => setState({ modalOpenLg: false })}>Dismiss Audit</Button>}
        >
          <p className="text-sm text-fg-muted">Spacious width sizing optimized for datagrid views, tables logs overview, or complex workflows form setups.</p>
        </Modal>
      </div>
    ),
  };

  return (
    <ShowcasePageLayout
      name={item.name}
      description={item.description}
      props={item.props}
      code={item.code}
      renderDemo={item.renderDemo}
    />
  );
}
