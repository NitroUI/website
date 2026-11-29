import React from "react";
import { Footer } from "@nitrobrain/ui";
import { Github, Twitter } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function FooterPage() {
  const item = {
    id: "footer",
    name: "Footer",
    description: "Visual footnote element featuring sections navigation, socials links, and copyright text blocks.",
    props: [
      { name: "brand", type: "string", default: "—", description: "Brand title caption" },
      { name: "description", type: "string", default: "—", description: "Service footnote description" },
      { name: "sections", type: "FooterSection[]", default: "[]", description: "Links layout mapping" },
      { name: "socials", type: "SocialItem[]", default: "[]", description: "Array of social links with icons" },
      { name: "copyright", type: "string", default: "—", description: "Ownership footer notice" },
      { name: "variant", type: "'default' | 'minimal' | 'bordered' | 'glass'", default: "'default'", description: "Background theme style mapping" },
      { name: "align", type: "'left' | 'center'", default: "'left'", description: "Footer content alignment orientation" },
    ],
    code: "import { Footer } from \"@nitrobrain/ui\";\nimport { Github, Twitter } from \"lucide-react\";\n\nexport default function Example() {\n  const sections = [\n    {\n      title: \"Product\",\n      links: [\n        { label: \"Components\", href: \"/components\" },\n        { label: \"Documentation\", href: \"/docs\" }\n      ]\n    },\n    {\n      title: \"Resources\",\n      links: [\n        { label: \"GitHub\", href: \"https://github.com\" },\n        { label: \"Changelog\", href: \"/changelog\" }\n      ]\n    }\n  ];\n\n  const socials = [\n    { label: \"GitHub\", href: \"https://github.com\", icon: <Github className=\"h-4 w-4\" /> },\n    { label: \"Twitter\", href: \"https://twitter.com\", icon: <Twitter className=\"h-4 w-4\" /> }\n  ];\n\n  return (\n    <Footer\n      brand=\"NitroUI\"\n      description=\"A modern minimal React component library.\"\n      sections={sections}\n      socials={socials}\n      copyright=\"© 2026 NitroUI. All rights reserved.\"\n    />\n  );\n}",
    renderDemo: () => {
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
