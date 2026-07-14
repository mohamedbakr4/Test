import QtyStepper from "./QtyStepper";
import { fmt } from "../utils/format";
export default function CameraCard({
  cam,
  qty,
  onChange,
  colorIndex = 0,
  onColorChange,
}) {
  const selected = qty > 0;
  return (
    <div
      className={`relative   flex min-[1312px]:flex-col max-[1312px]:flex-row gap-2 ${`... ${selected ? "border-indigo-500 ring-2 ring-indigo-200 bg-indigo-50/40" : "border-slate-200 bg-white hover:border-indigo-200"}`}  items-center rounded-2xl   bg-white p-4 shadow-sm  min-[1312px]:h-[370px] max-[1312px]:h-[220] min-w-[270px] max-w-[500px]    flex-1  `}
    >
      {cam.badge && (
        <span className="absolute -left-[-10px] sm:-top-[-50px] lg:-top-[-20px] max-[639px]:-top-[-50px]   z-10 rounded-full bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
          {cam.badge}
        </span>
      )}

      <div className="flex flex-col gap-4 items-center ">
        <div
          className="flex  min-[1312px]:w-[130px] max-[1312px]:w-[80px] 
          shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50"
        >
          <img
            src={cam.image}
            alt={cam.name}
            className="w-full h-full object-contain "
          />
        </div>
      </div>

      <div className="mt-3 flex flex-col flex-wrap items-start gap-2">
        <div className="flex  flex-col">
          <h3 className="text-[15px] font-bold leading-snug text-slate-900 line-clamp-1">
            {cam.name}
          </h3>
          <p className="mt-1 text-[12px] leading-snug text-slate-500 line-clamp-2 ">
            {cam.desc}
          </p>
          <button className="mt-0.5 w-fit text-[12px] font-semibold text-indigo-600 underline">
            Learn More
          </button>
        </div>

        <div className="mt-3 flex flex-row  justify-start gap-2">
          {cam.colors.map((c, i) => {
            const selected = i === colorIndex;
            return (
              <button
                key={c.label}
                onClick={() => onColorChange && onColorChange(i)}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  selected
                    ? "border-teal-400 bg-teal-50/50 text-slate-800"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                <img
                  src={c.img}
                  style={{
                    width: "20px",
                    color: c.hex === "#f5f5f0" ? "#1a1a1a" : c.hex,
                  }}
                />
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex w-[100%] items-end justify-between">
          <QtyStepper qty={qty} onChange={onChange} />
          <div className="flex flex-col items-end leading-tight">
            {cam.original && (
              <span className="text-[13px] font-medium text-rose-500 line-through">
                {fmt(cam.original)}
              </span>
            )}
            <span className="text-[15px] font-bold text-slate-600">
              {fmt(cam.price)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
