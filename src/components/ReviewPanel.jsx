import { ShieldCheck, Truck } from "lucide-react";
import ReviewLineItem from "./ReviewLineItem";
import { SHIPPING } from "../data/products";

function SectionLabel({ children }) {
  return <p className="mt-4 text-[10px] font-bold uppercase tracking-wide text-slate-400 first:mt-0">{children}</p>;
}

export default function ReviewPanel({
  selectedCams,
  camQty,
  setCamQty,
  selectedSensors,
  sensorQty,
  setSensorQty,
  selectedExtras,
  extraQty,
  setExtraQty,
  plan,
}) {
  return (
    <div className='w-[65%] max-[1312px]:w-[100%] '>
      <h2 className="text-[20px] font-extrabold text-slate-900">Your security system</h2>
      <p className="mt-1 text-[13px] leading-snug text-slate-500">
        Review your personalized protection system designed to keep what matters most safe.
      </p>
      <div className="mt-3 border-t border-slate-400" />

      {selectedCams.length > 0 && (
        <>
          <SectionLabel>Cameras</SectionLabel>
          <div className="mt-2 flex flex-col gap-3">
            {selectedCams.map((c) => (
              <ReviewLineItem
                key={c.id}
                image={c.image}
                name={c.name}
                qty={camQty[c.id]}
                onQtyChange={(v) => setCamQty((q) => ({ ...q, [c.id]: v }))}
                price={c.price * camQty[c.id]}
                original={c.original ? c.original * camQty[c.id] : null}
              />
            ))}
          </div>
          <div className="mt-4 border-t border-slate-400" />
        </>
      )}

      {selectedSensors.length > 0 && (
        <>
          <SectionLabel>Sensors</SectionLabel>
          <div className="mt-2 flex flex-col gap-3">
            {selectedSensors.map((s) => (
              <ReviewLineItem
                key={s.id}
                image={s.image}
                name={s.name}
                qty={sensorQty[s.id]}
                min={s.id === "hub" ? 1 : 0}
                onQtyChange={(v) => setSensorQty((q) => ({ ...q, [s.id]: v }))}
                price={s.price * sensorQty[s.id]}
                original={s.original ? s.original * sensorQty[s.id] : null}
              />
            ))}
          </div>
          <div className="mt-4 border-t border-slate-400" />
        </>
      )}

      {selectedExtras.length > 0 && (
        <>
          <SectionLabel>Accessories</SectionLabel>
          <div className="mt-2 flex flex-col gap-3">
            {selectedExtras.map((e) => (
              <ReviewLineItem
                key={e.id}
                image={e.image}
                name={e.name}
                qty={extraQty[e.id]}
                onQtyChange={(v) => setExtraQty((q) => ({ ...q, [e.id]: v }))}
                price={e.price * extraQty[e.id]}
                original={e.original ? e.original * extraQty[e.id] : null}
              />
            ))}
          </div>
          <div className="mt-4 border-t border-slate-400" />
        </>
      )}

      {plan && (
        <>
          <SectionLabel>Plan</SectionLabel>
          <div className="mt-2">
            <ReviewLineItem
              icon={<ShieldCheck size={16} />}
              nameNode={
                <span className="truncate text-[12.5px] font-bold text-slate-900">
                  Cam <span className="text-indigo-600">Unlimited</span>
                </span>
              }
              name={plan.name}
              price={plan.price}
              original={plan.original}
              period={plan.period}
            />
          </div>
        </>
      )}

      <div className="mt-4">
        <ReviewLineItem icon={<Truck size={16} className="text-emerald-500" />} name={SHIPPING.name} price={SHIPPING.price} original={SHIPPING.original} />
      </div>
    </div>
  );
}
