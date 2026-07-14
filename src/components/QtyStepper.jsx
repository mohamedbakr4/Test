import { Minus, Plus } from "lucide-react";

export default function QtyStepper({ qty, onChange, min = 0 }) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, qty - 1))}
        disabled={qty <= min}
        className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
      >
        <Minus size={11} />
      </button>
      <span className="w-3 text-center text-[13px] font-bold text-slate-800">{qty}</span>
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(qty + 1)}
        className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
      >
        <Plus size={11} />
      </button>
    </div>
  );
}

