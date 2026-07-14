import QtyStepper from "./QtyStepper";
import { fmt } from "../utils/format";

export default function SimpleLineCard({ item, qty, onChange, min = 0 }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-[13px] font-bold text-slate-900">{item.name}</p>
          <div className="flex items-baseline gap-1.5">
            {item.original && <span className="text-[11px] font-medium text-rose-500 line-through">{fmt(item.original)}</span>}
            <span className="text-[13px] font-extrabold text-slate-900">
              {item.price === 0 ? <span className="text-emerald-600">Free</span> : fmt(item.price)}
            </span>
          </div>
        </div>
      </div>
      <QtyStepper qty={qty} onChange={onChange} min={min} />
    </div>
  );
}
