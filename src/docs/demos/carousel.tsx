import { Carousel } from "@nitrobrain/ui";


import { DemoSandbox } from "../../components/DemoSandbox";

export default function Demo() {
  const renderDemo = () => {
      const slides = [
        <div key="1" className="h-full min-h-56 bg-gradient-to-r text-fg p-6 flex flex-col justify-center rounded-2xl">
          <h3 className="text-lg font-semibold">Interactive Card Slide 1</h3>
          <p className="text-fg-muted text-sm mt-2">Perfect layout showcase slider.</p>
        </div>,
        <div key="2" className="h-full min-h-56 bg-elevated text-fg p-6 flex flex-col justify-center rounded-2xl">
          <h3 className="text-lg font-semibold">Analytics Data Slide 2</h3>
          <p className="text-fg text-sm mt-2">Fully responsive CSS transition motion.</p>
        </div>,
        <div key="3" className="h-full min-h-56 bg-elevated text-fg p-6 flex flex-col justify-center rounded-2xl">
          <h3 className="text-lg font-semibold">Security Check Slide 3</h3>
          <p className="text-fg text-sm mt-2">Telemetry audit reviews logs.</p>
        </div>,
      ];
      return (
        <div className="max-w-3xl bg-surface p-6 border rounded-xl mx-auto border-line">
          <p className="text-xs font-semibold text-fg-muted mb-3">Carousel Slider Sandbox</p>
          <Carousel items={slides} />
        </div>
      );
    };

  return <DemoSandbox render={renderDemo} />;
}
