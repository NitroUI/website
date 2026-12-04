import { useState } from "react";
import { Textarea } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

function TextareaDemo() {
  const [bio, setBio] = useState("Building calm interfaces with NitroUI.");
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Default with counter</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Textarea
            label="Bio"
            description="Tell us about yourself."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            showCount
            maxLength={200}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Filled, no resize</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Textarea label="Notes" variant="filled" resize="none" placeholder="Write a note…" />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-fg-muted mb-3">Error state</p>
        <div className="space-y-4 bg-surface p-4 border border-line rounded-xl">
          <Textarea label="Message" error errorMessage="Message is required." />
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const renderDemo = () => <TextareaDemo />;

  return <DemoSandbox render={renderDemo} />;
}
