import StepShell from "../StepShell";
import SimpleLineCard from "../SimpleLineCard";
import { SENSORS, STEPS } from "../../data/products";

export default function SensorsStep({ isOpen, onToggle, sensorQty, setSensorQty, summary, onNext }) {
  return (
    <StepShell step={STEPS[2]} isOpen={isOpen} onToggle={onToggle} summary={summary}>
      <div className="flex flex-col gap-3">
        {SENSORS.map((s) => (
          <SimpleLineCard
            key={s.id}
            item={s}
            qty={sensorQty[s.id]}
            min={s.id === "hub" ? 1 : 0}
            onChange={(v) => setSensorQty((q) => ({ ...q, [s.id]: v }))}
          />
        ))}
      </div>
      <button
        onClick={onNext}
        className="mt-5 w-full rounded-full border border-indigo-300 py-2.5 text-[13px] font-bold text-indigo-600 transition hover:bg-indigo-50"
      >
        Next: Add extra protection
      </button>
    </StepShell>
  );
}
