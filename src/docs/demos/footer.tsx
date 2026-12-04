import { Footer } from "@nitrobrain/ui";
import { Github, Twitter } from "lucide-react";

import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => {
      const footerSections = [
        {
          title: "Product",
          links: [
            { label: "Components", href: "#components" },
            { label: "Documentation", href: "#documentation" },
          ],
        },
        {
          title: "Legal",
          links: [
            { label: "Terms of service", href: "#terms-of-service" },
            { label: "Security policy", href: "#security-policy" },
          ],
        },
      ];
      const socials = [
        { label: "GitHub", href: "https://github.com", icon: <Github className="h-4 w-4" /> },
        { label: "Twitter", href: "https://twitter.com", icon: <Twitter className="h-4 w-4" /> },
      ];
      return (
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Bordered Style Footer (Left Aligned)</p>
            <div className="border border-line rounded-xl overflow-hidden bg-inset">
              <Footer
                variant="bordered"
                align="left"
                brand="NitroUI Systems"
                description="Premium React libraries built to speed up telemetry console layouts."
                sections={footerSections}
                socials={socials}
                copyright="© 2026 NitroUI. Left version."
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-muted mb-2">Glass Surface Style Footer (Center Aligned)</p>
            <div className="border border-line rounded-xl overflow-hidden bg-inset">
              <Footer
                variant="glass"
                align="center"
                brand="NitroUI Glassmorphic"
                description="Modern translucent elements tailored for developers."
                sections={footerSections}
                socials={socials}
                copyright="© 2026 NitroUI. Center version."
              />
            </div>
          </div>
        </div>
      );
    };
  
  return <DemoSandbox render={renderDemo} />;
}
