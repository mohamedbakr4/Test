import QtyStepper from "./QtyStepper";
import { fmt } from "../utils/format";

/**
 * A single row inside the review card.
 * `price`/`original` are LINE TOTALS (unit price already multiplied by qty).
 * `image` is optional — pass a product thumbnail to show it in a small square box.
 */
export default function ReviewLineItem({ image, icon, name, nameNode, qty, onQtyChange, min = 0, price, original, period = "" }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2.5">
        {image && (
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-slate-100">
            <img src={image} alt={name} className="h-full w-full object-cover" />
          </div>
        )}
        {icon && <span className="shrink-0 text-indigo-500">{icon}</span>}
        {nameNode ? nameNode : <span className="truncate text-[12.5px] font-medium text-slate-700">{name}</span>}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {onQtyChange && <QtyStepper qty={qty} onChange={onQtyChange} min={min} />}
        <div className="flex min-w-[68px] items-baseline justify-end gap-1.5">
          {original != null && (
            <span className="text-[11px] text-slate-400 line-through">
              {fmt(original)}
              {period}
            </span>
          )}
          <span className="text-[13px] font-bold text-indigo-700">
            {price === 0 ? (
              <span className="text-indigo-700">FREE</span>
            ) : (
              <>
                {fmt(price)}
                {period}
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
