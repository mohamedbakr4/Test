import StepShell from "../StepShell";
import { PLANS, STEPS } from "../../data/products";
import { fmt } from "../../utils/format";

export default function PlanStep({ isOpen, onToggle, planId, setPlanId, summary, onNext }) {
  return (
    <StepShell step={STEPS[1]} isOpen={isOpen} onToggle={onToggle} summary={summary}>
      <div className="flex flex-col gap-3">
        {PLANS.map((p) => (
          <label
            key={p.id}
            className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 ${
              planId === p.id ? "border-indigo-400 bg-indigo-50/40 ring-1 ring-indigo-300" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="radio"
                checked={planId === p.id}
                onChange={() => setPlanId(p.id)}
                className="h-4 w-4 accent-indigo-600"
              />
              <div>
                <p className="text-[13px] font-bold">{p.name}</p>
                <p className="text-[11px] text-slate-500">{p.desc}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-extrabold text-indigo-700">
                {fmt(p.price)}
                {p.period}
              </p>
              <p className="text-[11px] text-slate-400 line-through">
                {fmt(p.original)}
                {p.period}
              </p>
            </div>
          </label>
        ))}
        <button
          type="button"
          onClick={() => setPlanId(null)}
          className={`rounded-2xl border p-4 text-left text-[13px] font-bold ${
            planId === null ? "border-indigo-400 bg-indigo-50/40 ring-1 ring-indigo-300" : "border-slate-200 bg-white text-slate-500"
          }`}
        >
          No plan, thanks
        </button>
      </div>
      <button
        onClick={onNext}
        className="mt-5 w-full rounded-full border border-indigo-300 py-2.5 text-[13px] font-bold text-indigo-600 transition hover:bg-indigo-50"
      >
        Next: Choose your sensors
      </button>
    </StepShell>
  );
}
