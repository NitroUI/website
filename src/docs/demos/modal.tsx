import { Button, Modal } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => (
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
    );

  return <DemoSandbox render={renderDemo} />;
}
