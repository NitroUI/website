import { useState } from "react";
import { Alert, Button } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const [visible, setVisible] = useState({ quota: true, telemetry: true });

  const dismiss = (id: "quota" | "telemetry") =>
    setVisible((current) => ({ ...current, [id]: false }));

  const renderDemo = () => (
      <div className="space-y-7">
        <div>
          <p className="mb-3 text-xs font-semibold text-fg-muted">Filled</p>
          <div className="grid gap-3 md:grid-cols-2">
            <Alert variant="primary" title="Primary notice">
              System updates are pending configuration review.
            </Alert>
            <Alert variant="success" title="Backup complete">
              Account logs were saved to the secondary vault.
            </Alert>
            <Alert variant="info" title="Information update">
              New compile features are active for this workspace.
            </Alert>
            <Alert variant="warning" title="Warning threshold">
              Daily telemetry volume has passed 85% of its limit.
            </Alert>
            <Alert variant="help" title="Help available">
              The migration guide covers every renamed prop.
            </Alert>
            <Alert variant="danger" title="Write failure">
              Storage quota reached. Configuration cannot be saved.
            </Alert>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold text-fg-muted">Outlined</p>
          <div className="grid gap-3 md:grid-cols-2">
            <Alert variant="info" styleType="outlined" title="Information update">
              New compile features are active for this workspace.
            </Alert>
            <Alert variant="success" styleType="outlined" title="Validation passed">
              Credential certificates were verified successfully.
            </Alert>
            <Alert variant="warning" styleType="outlined" title="High CPU load">
              Server memory usage is peaking at 92.4% capacity.
            </Alert>
            <Alert variant="danger" styleType="outlined" title="Disk full">
              Docker disk directories are completely full.
            </Alert>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold text-fg-muted">Actions and dismissal</p>
          <div className="space-y-3">
            {visible.quota && (
              <Alert
                variant="danger"
                title="Storage quota reached"
                action={
                  <Button size="sm" appearance="outlined">
                    Review usage
                  </Button>
                }
                onDismiss={() => dismiss("quota")}
              >
                Writes are blocked until you free up space or raise the workspace limit.
              </Alert>
            )}
            {visible.telemetry && (
              <Alert
                variant="warning"
                title="Usage approaching limit"
                action={<Button size="sm">Upgrade plan</Button>}
                onDismiss={() => dismiss("telemetry")}
              >
                Request volume is at 85% of the daily threshold.
              </Alert>
            )}
            {(!visible.quota || !visible.telemetry) && (
              <Button
                size="sm"
                variant="text"
                onClick={() => setVisible({ quota: true, telemetry: true })}
              >
                Restore alerts
              </Button>
            )}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold text-fg-muted">Sizes</p>
          <div className="space-y-3">
            <Alert variant="success" size="sm" title="Small" onDismiss={() => {}}>
              Compact alert for dense layouts.
            </Alert>
            <Alert variant="success" size="md" title="Medium">
              Default size for most surfaces.
            </Alert>
            <Alert variant="success" size="lg" title="Large">
              Roomy alert for onboarding and empty states.
            </Alert>
          </div>
        </div>
      </div>
    );

  return <DemoSandbox render={renderDemo} />;
}
