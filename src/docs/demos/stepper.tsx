import { Button, Divider, Stepper } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = (state, setState) => {
      const steps = [
        { id: "ident", label: "Verify Keys" },
        { id: "billing", label: "Setup Plan" },
        { id: "review", label: "Audit Review" },
        { id: "complete", label: "Deployment" },
      ];
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Stepper - Initial State (Step 1 Active)</p>
            <Stepper items={steps} activeStep={0} />
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Stepper - Mid Process (Step 3 Active)</p>
            <Stepper items={steps} activeStep={2} />
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Stepper - Completed State (All Completed)</p>
            <Stepper items={steps} activeStep={4} />
          </div>

          <Divider />

          <div>
            <p className="text-xs font-semibold text-info mb-3">Interactive Setup Simulator</p>
            <Stepper items={steps} activeStep={state.stepperActive || 0} />
            <div className="flex gap-2 mt-4">
              <Button size="sm" appearance="outlined" onClick={() => setState({ stepperActive: Math.max(0, (state.stepperActive || 0) - 1) })}>Back</Button>
              <Button size="sm" onClick={() => setState({ stepperActive: Math.min(4, (state.stepperActive || 0) + 1) })}>Proceed Next</Button>
            </div>
          </div>
        </div>
      );
    };
  
  return <DemoSandbox render={renderDemo} />;
}
