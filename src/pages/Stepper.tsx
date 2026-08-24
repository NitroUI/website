import React from "react";
import { Button, Divider, Stepper } from "@nitrobrain/ui";

import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function StepperPage() {
  const item = {
    id: "stepper",
    name: "Stepper",
    description: "Horizontal workflow tracker displaying step numbers and descriptions.",
    props: [
      { name: "items", type: "StepperItem[]", default: "[]", description: "Workflow node labels" },
      { name: "activeStep", type: "number", default: "0", description: "Zero-based index of current step" },
    ],
    code: "import React, { useState } from \"react\";\nimport { Stepper, Button } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const [step, setStep] = useState(1);\n\n  const steps = [\n    { id: \"plan\", label: \"Plan\" },\n    { id: \"build\", label: \"Build\" },\n    { id: \"ship\", label: \"Ship\" }\n  ];\n\n  return (\n    <div className=\"space-y-4\">\n      <Stepper items={steps} activeStep={step} />\n      <div className=\"flex gap-2\">\n        <Button size=\"sm\" onClick={() => setStep(Math.max(0, step - 1))}>Back</Button>\n        <Button size=\"sm\" onClick={() => setStep(Math.min(2, step + 1))}>Next</Button>\n      </div>\n    </div>\n  );\n}",
    renderDemo: (state, setState) => {
      const steps = [
        { id: "ident", label: "Verify Keys" },
        { id: "billing", label: "Setup Plan" },
        { id: "review", label: "Audit Review" },
        { id: "complete", label: "Deployment" },
      ];
      return (
        <div className="space-y-8">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Stepper - Initial State (Step 1 Active)</p>
            <Stepper items={steps} activeStep={0} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Stepper - Mid Process (Step 3 Active)</p>
            <Stepper items={steps} activeStep={2} />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Stepper - Completed State (All Completed)</p>
            <Stepper items={steps} activeStep={4} />
          </div>

          <Divider />

          <div>
            <p className="text-xs font-semibold text-indigo-600 mb-3">Interactive Setup Simulator</p>
            <Stepper items={steps} activeStep={state.stepperActive || 0} />
            <div className="flex gap-2 mt-4">
              <Button size="sm" appearance="outlined" onClick={() => setState({ stepperActive: Math.max(0, (state.stepperActive || 0) - 1) })}>Back</Button>
              <Button size="sm" onClick={() => setState({ stepperActive: Math.min(4, (state.stepperActive || 0) + 1) })}>Proceed Next</Button>
            </div>
          </div>
        </div>
      );
    },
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
