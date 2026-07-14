import StepShell from "../StepShell";
import CameraCard from "../CameraCard";
import { CAMERAS, STEPS } from "../../data/products";

export default function CamerasStep({
  isOpen,
  onToggle,
  camQty,
  setCamQty,
  camColor,
  setCamColor,
  summary,
  onNext,
}) {
  return (
    <StepShell
      step={STEPS[0]}
      isOpen={isOpen}
      onToggle={onToggle}
      summary={summary}
    >
      <div className="flex flex-wrap gap-3 justify-center items-center  ">
        {CAMERAS.map((cam) => (
          <CameraCard
            key={cam.id}
            cam={cam}
            qty={camQty[cam.id]}
            onChange={(v) => setCamQty((q) => ({ ...q, [cam.id]: v }))}
            colorIndex={camColor[cam.id]}
            onColorChange={(i) => setCamColor((q) => ({ ...q, [cam.id]: i }))}
          />
        ))}
      </div>
      <button
        onClick={onNext}
        className="mt-5 w-full rounded-full border border-indigo-300 py-2.5 text-[13px] font-bold text-indigo-600 transition hover:bg-indigo-50"
      >
        Next: Choose your plan
      </button>
    </StepShell>
  );
}
