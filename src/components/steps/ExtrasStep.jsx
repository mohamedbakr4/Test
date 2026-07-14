import StepShell from "../StepShell";
import SimpleLineCard from "../SimpleLineCard";
import { EXTRAS, STEPS } from "../../data/products";

export default function ExtrasStep({ isOpen, onToggle, extraQty, setExtraQty, summary }) {
  return (
    <StepShell step={STEPS[3]} isOpen={isOpen} onToggle={onToggle} summary={summary}>
      <div className="flex flex-col gap-3">
        {EXTRAS.map((e) => (
          <SimpleLineCard
            key={e.id}
            item={e}
            qty={extraQty[e.id]}
            onChange={(v) => setExtraQty((q) => ({ ...q, [e.id]: v }))}
          />
        ))}
      </div>
    </StepShell>
  );
}
