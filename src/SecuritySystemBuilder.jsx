import { useState, useMemo } from "react";
import CamerasStep from "./components/steps/CamerasStep";
import PlanStep from "./components/steps/PlanStep";
import SensorsStep from "./components/steps/SensorsStep";
import ExtrasStep from "./components/steps/ExtrasStep";
import ReviewPanel from "./components/ReviewPanel";
import GuaranteeCard from "./components/GuaranteeCard";
import { CAMERAS, PLANS, SENSORS, EXTRAS, SHIPPING } from "./data/products";

export default function SecuritySystemBuilder() {
  const [openStep, setOpenStep] = useState(1);

  const [camQty, setCamQty] = useState(() =>
    Object.fromEntries(CAMERAS.map((c) => [c.id, c.defaultQty])),
  );
  const [camColor, setCamColor] = useState(() =>
    Object.fromEntries(CAMERAS.map((c) => [c.id, 0])),
  );
  const [planId, setPlanId] = useState("cam-unlimited");
  const [sensorQty, setSensorQty] = useState(() =>
    Object.fromEntries(SENSORS.map((s) => [s.id, s.defaultQty])),
  );
  const [extraQty, setExtraQty] = useState(() =>
    Object.fromEntries(EXTRAS.map((e) => [e.id, e.defaultQty])),
  );

  const selectedCams = CAMERAS.filter((c) => camQty[c.id] > 0);
  const selectedSensors = SENSORS.filter((s) => sensorQty[s.id] > 0);
  const selectedExtras = EXTRAS.filter((e) => extraQty[e.id] > 0);
  const plan = PLANS.find((p) => p.id === planId);

  const { subtotal, originalTotal, savings } = useMemo(() => {
    let sub = 0;
    let orig = 0;
    selectedCams.forEach((c) => {
      sub += c.price * camQty[c.id];
      orig += (c.original ?? c.price) * camQty[c.id];
    });
    selectedSensors.forEach((s) => {
      sub += s.price * sensorQty[s.id];
      orig += (s.original ?? s.price) * sensorQty[s.id];
    });
    selectedExtras.forEach((e) => {
      sub += e.price * extraQty[e.id];
      orig += (e.original ?? e.price) * extraQty[e.id];
    });
    if (plan) {
      sub += plan.price;
      orig += plan.original ?? plan.price;
    }
    sub += SHIPPING.price;
    orig += SHIPPING.original ?? SHIPPING.price;
    return {
      subtotal: sub,
      originalTotal: orig,
      savings: Math.max(0, orig - sub),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camQty, sensorQty, extraQty, planId]);

  const toggleStep = (n) => setOpenStep(openStep === n ? 0 : n);

  const camSummary = `${selectedCams.reduce((a, c) => a + camQty[c.id], 0)} selected`;
  const planSummary = plan ? plan.name : "None selected";
  const sensorSummary = `${selectedSensors.length} selected`;
  const extraSummary = `${selectedExtras.length} selected`;

  return (
    <div className="min-h-screen w-full bg-white font-sans text-slate-900">
      <div className="mx-auto flex flex-col max-[1312px]:flex-row  max-[1160px]:flex-col   gap-8 px-4 py-8 lg:px-8  ">
        <div className="flex  flex-col gap-4 w-[100%] max-[1160px]:w-[100%]">
          <CamerasStep
            isOpen={openStep === 1}
            onToggle={() => toggleStep(1)}
            camQty={camQty}
            setCamQty={setCamQty}
            camColor={camColor}
            setCamColor={setCamColor}
            summary={camSummary}
            onNext={() => setOpenStep(2)}
          />

          <PlanStep
            isOpen={openStep === 2}
            onToggle={() => toggleStep(2)}
            planId={planId}
            setPlanId={setPlanId}
            summary={planSummary}
            onNext={() => setOpenStep(3)}
          />

          <SensorsStep
            isOpen={openStep === 3}
            onToggle={() => toggleStep(3)}
            sensorQty={sensorQty}
            setSensorQty={setSensorQty}
            summary={sensorSummary}
            onNext={() => setOpenStep(4)}
          />

          <ExtrasStep
            isOpen={openStep === 4}
            onToggle={() => toggleStep(4)}
            extraQty={extraQty}
            setExtraQty={setExtraQty}
            summary={extraSummary}
          />
        </div>

        <div className="flex max-[1312px]:w-[30%] max-[1160px]:w-[100%] flex-row max-[1312px]:flex-col gap-10 sm:h-fit rounded-3xl bg-indigo-50/60 p-6   md:p-8">
          <ReviewPanel
            selectedCams={selectedCams}
            camQty={camQty}
            setCamQty={setCamQty}
            selectedSensors={selectedSensors}
            sensorQty={sensorQty}
            setSensorQty={setSensorQty}
            selectedExtras={selectedExtras}
            extraQty={extraQty}
            setExtraQty={setExtraQty}
            plan={plan}
          />
          <GuaranteeCard
            subtotal={subtotal}
            originalTotal={originalTotal}
            savings={savings}
          />
        </div>
      </div>
    </div>
  );
}
