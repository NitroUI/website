import { Accordion } from "@nitrobrain/ui";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Standard Single Selection Accordion</p>
          <Accordion
            items={[
              { id: "1", header: "Why choose NitroUI?", content: "It offers a rich design system, custom typography, full typesafety, and standard layouts optimized for client responsiveness." },
              { id: "2", header: "What dependencies are required?", content: "NitroUI is built purely on top of React, TailwindCSS utilities, and Lucide icons. It works with Vite, Next.js, and raw custom apps." },
              { id: "3", header: "Is SSR supported?", content: "Yes! All components are SSR safe out-of-the-box, ensuring compatibility with frameworks like Next.js App Router." },
            ]}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-fg-muted mb-2">Multi-Expandable Accordion with Pre-opened Section</p>
          <Accordion
            allowMultiple
            defaultOpenIds={["sec-a", "sec-c"]}
            items={[
              { id: "sec-a", header: "Section A (Initially Opened)", content: "This section is open by default. Because allowMultiple is active, clicking other sections will not collapse this one." },
              { id: "sec-b", header: "Section B (Closed)", content: "This section starts closed but can be toggled without closing others." },
              { id: "sec-c", header: "Section C (Initially Opened)", content: "Another section open by default, demonstrating multiple initial toggles." },
            ]}
          />
        </div>
      </div>
    );
  
  return <DemoSandbox render={renderDemo} />;
}
