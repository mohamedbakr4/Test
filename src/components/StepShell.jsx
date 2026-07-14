import { ChevronDown, ChevronUp } from "lucide-react";

export default function StepShell({ step, isOpen, onToggle, summary, children }) {
  const Icon = step.icon;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <Icon size={16} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Step {step.id} of 4</p>
            <p className="text-[15px] font-bold text-slate-900">{step.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {summary && (
            <span className="hidden text-[12px] font-semibold text-indigo-500 sm:inline">{summary}</span>
          )}
          {isOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
        </div>
      </button>
      {isOpen && <div className="border-t border-slate-100 px-4 pb-5 pt-4">{children}</div>}
    </div>
  );
}
