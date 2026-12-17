import { useMemo, useState } from "react";

export function BmiCalculatorTool() {
  const [heightUnit, setHeightUnit] = useState<"ft" | "cm">("ft");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");

  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(8);
  const [cm, setCm] = useState(173);
  const [weight, setWeight] = useState(70);

  const metrics = useMemo(() => {
    const heightMeters =
      heightUnit === "ft" ? (feet * 12 + inches) * 0.0254 : cm / 100;
    const weightKg = weightUnit === "kg" ? weight : weight * 0.45359237;

    if (heightMeters <= 0.4 || weightKg <= 10) {
      return null;
    }

    const bmi = weightKg / (heightMeters * heightMeters);
    const minHealthyKg = 18.5 * heightMeters * heightMeters;
    const maxHealthyKg = 24.9 * heightMeters * heightMeters;
    const asianMaxHealthyKg = 22.9 * heightMeters * heightMeters;

    let whoCategory = "Normal Weight";
    let tone = "emerald";
    if (bmi < 18.5) {
      whoCategory = "Underweight";
      tone = "amber";
    } else if (bmi < 25) {
      whoCategory = "Normal Weight";
      tone = "emerald";
    } else if (bmi < 30) {
      whoCategory = "Overweight";
      tone = "amber";
    } else {
      whoCategory = "Obese";
      tone = "rose";
    }

    let asianCategory = "Normal (South Asian Cutoff)";
    if (bmi < 18.5) asianCategory = "Underweight";
    else if (bmi < 23) asianCategory = "Normal (South Asian Healthy)";
    else if (bmi < 25) asianCategory = "Overweight (South Asian Cutoff)";
    else asianCategory = "Obese (South Asian Cutoff)";

    const markerPct = Math.max(0, Math.min(100, ((bmi - 14) / (36 - 14)) * 100));

    return {
      bmi,
      whoCategory,
      asianCategory,
      tone,
      minHealthyKg,
      maxHealthyKg,
      asianMaxHealthyKg,
      markerPct,
    };
  }, [heightUnit, weightUnit, feet, inches, cm, weight]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {/* Unit Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setHeightUnit("ft")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              heightUnit === "ft" ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Feet &amp; Inches
          </button>
          <button
            type="button"
            onClick={() => setHeightUnit("cm")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              heightUnit === "cm" ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Centimeters (cm)
          </button>
        </div>

        <div className="inline-flex p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setWeightUnit("kg")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              weightUnit === "kg" ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Kilograms (kg)
          </button>
          <button
            type="button"
            onClick={() => setWeightUnit("lbs")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              weightUnit === "lbs" ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Pounds (lbs)
          </button>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {heightUnit === "ft" ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="bmi-ft" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Height (Feet)
              </label>
              <input
                id="bmi-ft"
                type="number"
                min={3}
                max={8}
                value={feet}
                onChange={(e) => setFeet(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label htmlFor="bmi-in" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Inches
              </label>
              <input
                id="bmi-in"
                type="number"
                min={0}
                max={11}
                value={inches}
                onChange={(e) => setInches(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>
        ) : (
          <div>
            <label htmlFor="bmi-cm" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Height (cm)
            </label>
            <input
              id="bmi-cm"
              type="number"
              min={80}
              max={250}
              value={cm}
              onChange={(e) => setCm(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        )}

        <div>
          <label htmlFor="bmi-weight" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Weight ({weightUnit})
          </label>
          <input
            id="bmi-weight"
            type="number"
            min={15}
            max={350}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
      </div>

      {/* Results */}
      {metrics ? (
        <div className="space-y-5">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">Your Body Mass Index (BMI)</p>
                <p className="font-mono text-4xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {metrics.bmi.toFixed(1)}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm font-bold text-emerald-800">{metrics.whoCategory}</p>
                <p className="text-xs text-slate-600 mt-0.5">{metrics.asianCategory}</p>
              </div>
            </div>

            {/* Visual Scale */}
            <div>
              <svg
                viewBox="0 0 400 32"
                className="w-full h-8 overflow-visible"
                role="img"
                aria-label={`BMI scale showing ${metrics.bmi.toFixed(1)}`}
              >
                <rect x="0" y="12" width="80" height="10" rx="3" fill="#38bdf8" />
                <rect x="82" y="12" width="118" height="10" rx="2" fill="#10b981" />
                <rect x="202" y="12" width="90" height="10" rx="2" fill="#fbbf24" />
                <rect x="294" y="12" width="106" height="10" rx="3" fill="#f43f5e" />
                <polygon
                  points={`${(metrics.markerPct / 100) * 400},10 ${
                    (metrics.markerPct / 100) * 400 - 6
                  },0 ${(metrics.markerPct / 100) * 400 + 6},0`}
                  fill="#0f172a"
                />
              </svg>
              <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                <span>14</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>36+</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm tabular-nums">
            <div className="p-4 rounded-lg border border-slate-200">
              <p className="text-xs text-slate-500">WHO Healthy Weight Range</p>
              <p className="font-mono font-bold text-slate-900 mt-1">
                {metrics.minHealthyKg.toFixed(1)} kg – {metrics.maxHealthyKg.toFixed(1)} kg
              </p>
            </div>
            <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50/40">
              <p className="text-xs text-emerald-800">South Asian Ideal Weight Range</p>
              <p className="font-mono font-bold text-emerald-950 mt-1">
                {metrics.minHealthyKg.toFixed(1)} kg – {metrics.asianMaxHealthyKg.toFixed(1)} kg
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
          Please enter valid height and weight values to compute your BMI.
        </div>
      )}
    </div>
  );
}
