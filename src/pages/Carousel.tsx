import React from "react";
import { Card, Carousel } from "@nitrobrain/ui";
import { Check } from "lucide-react";
import ShowcasePageLayout from "../components/ShowcasePageLayout";

export default function CarouselPage() {
  const item = {
    id: "carousel",
    name: "Carousel",
    description: "Compact sequential slider showing visual graphics cards or custom list slides.",
    props: [
      { name: "items", type: "React.ReactNode[]", default: "[]", description: "Array of JSX elements to slide through" },
    ],
    code: "import { Carousel, Panel } from \"@nitrobrain/ui\";\n\nexport default function Example() {\n  const slides = [\n    <div key=\"slide-1\" className=\"p-8 bg-slate-900 text-white rounded-2xl\">\n      <h3 className=\"text-xl font-bold\">Slide 1</h3>\n      <p className=\"mt-2 text-slate-300\">Feature demo presentation block.</p>\n    </div>,\n    <div key=\"slide-2\" className=\"p-8 bg-indigo-900 text-white rounded-2xl\">\n      <h3 className=\"text-xl font-bold\">Slide 2</h3>\n      <p className=\"mt-2 text-indigo-200\">Interactive content slider element.</p>\n    </div>\n  ];\n\n  return <Carousel items={slides} />;\n}",
    renderDemo: () => {
      const slides = [
        <div key="1" className="h-full min-h-32 bg-gradient-to-r text-fg p-6 flex flex-col justify-center rounded-2xl">
          <h3 className="text-lg font-semibold">Interactive Card Slide 1</h3>
          <p className="text-fg-muted text-sm mt-2">Perfect layout showcase slider.</p>
        </div>,
        <div key="2" className="h-full min-h-32 bg-elevated text-fg p-6 flex flex-col justify-center rounded-2xl">
          <h3 className="text-lg font-semibold">Analytics Data Slide 2</h3>
          <p className="text-fg text-sm mt-2">Fully responsive CSS transition motion.</p>
        </div>,
        <div key="3" className="h-full min-h-32 bg-elevated text-fg p-6 flex flex-col justify-center rounded-2xl">
          <h3 className="text-lg font-semibold">Security Check Slide 3</h3>
          <p className="text-fg text-sm mt-2">Telemetry audit reviews logs.</p>
        </div>,
      ];
      return (
        <div className="max-w-2xl bg-surface p-6 border rounded-xl mx-auto border-line">
          <p className="text-xs font-semibold text-fg-muted mb-3">Carousel Slider Sandbox</p>
          <Carousel items={slides} />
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
