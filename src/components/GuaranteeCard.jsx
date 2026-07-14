import { fmt } from "../utils/format";
import { GUARANTEE } from "../data/products";



export default function GuaranteeCard({ subtotal, originalTotal, savings, monthlyEstimate = "19.19" }) {
  return (
    <div>
      <div className="flex items-start gap-4">
        <img src={`${import.meta.env.BASE_URL}991e1497c0a1c9e070778c8eb0abab6e98ddb05a.png`}  style={{width:'78px'}} />
        <div>
          <p className="text-[15px] font-bold text-slate-900">{GUARANTEE.title}</p>
          <p className="mt-1 text-[12.5px] leading-snug text-slate-500">{GUARANTEE.desc}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className=" bg-indigo-700 px-3 py-1.5 text-[11px] font-semibold text-white">
          as low as ${monthlyEstimate}/mo
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-[13px] text-slate-400 line-through">{fmt(originalTotal)}</span>
          <span className="text-[24px] font-extrabold text-indigo-700">{fmt(subtotal)}</span>
        </div>
      </div>

      {savings > 0 && (
        <p className="mt-3 text-[12.5px] font-semibold text-teal-600 text-center">
          Congrats! You're saving {fmt(savings)} on your security bundle!
        </p>
      )}

      <button className="mt-4 w-full  bg-indigo-700 py-3 text-[13.5px] font-bold text-white transition hover:bg-indigo-800">
        Checkout
      </button>
      <button className="mt-2.5 w-full text-center text-[12px] font-medium italic text-slate-500 underline">
        Save my system for later
      </button>
    </div>
  );
}
