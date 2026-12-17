import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  birthWeekday: string;
  nextBirthdayDays: number;
  nextBirthdayMonths: number;
  isBirthdayToday: boolean;
}

function calculateExactAge(dobStr: string, targetStr: string): AgeResult | null {
  if (!dobStr || !targetStr) return null;
  const dob = new Date(`${dobStr}T00:00:00`);
  const target = new Date(`${targetStr}T00:00:00`);
  if (Number.isNaN(dob.getTime()) || Number.isNaN(target.getTime()) || dob > target) {
    return null;
  }

  let years = target.getFullYear() - dob.getFullYear();
  let months = target.getMonth() - dob.getMonth();
  let days = target.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diffMs = target.getTime() - dob.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const birthWeekday = weekdays[dob.getDay()];

  const isBirthdayToday =
    dob.getMonth() === target.getMonth() && dob.getDate() === target.getDate();

  let nextBirthday = new Date(target.getFullYear(), dob.getMonth(), dob.getDate());
  if (nextBirthday <= target) {
    nextBirthday = new Date(target.getFullYear() + 1, dob.getMonth(), dob.getDate());
  }

  let nbMonths = nextBirthday.getMonth() - target.getMonth();
  let nbDays = nextBirthday.getDate() - target.getDate();
  if (nbDays < 0) {
    nbMonths -= 1;
    const prevLast = new Date(nextBirthday.getFullYear(), nextBirthday.getMonth(), 0).getDate();
    nbDays += prevLast;
  }
  if (nbMonths < 0) {
    nbMonths += 12;
  }

  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    totalDays,
    totalHours,
    totalMinutes,
    birthWeekday,
    nextBirthdayDays: isBirthdayToday ? 0 : nbDays,
    nextBirthdayMonths: isBirthdayToday ? 0 : nbMonths,
    isBirthdayToday,
  };
}

export function AgeCalculatorTool() {
  const todayStr = new Date().toISOString().split("T")[0];
  const [dob, setDob] = useState("2000-08-14");
  const [targetDate, setTargetDate] = useState(todayStr);

  const result = useMemo(() => calculateExactAge(dob, targetDate), [dob, targetDate]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dob-input" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Date of Birth (Paidaish ki Tareekh)
          </label>
          <input
            id="dob-input"
            type="date"
            value={dob}
            max={targetDate}
            onChange={(e) => setDob(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
          />
        </div>

        <div>
          <label htmlFor="target-input" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Calculate Age As Of (Job Closing Date / Today)
          </label>
          <input
            id="target-input"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTargetDate(todayStr)}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
        >
          Set Target to Today
        </button>
        <button
          type="button"
          onClick={() => {
            setDob("2000-08-14");
            setTargetDate(todayStr);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {!result ? (
        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
          Please ensure your Date of Birth is earlier than or equal to the target calculation date.
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200">
            <p className="text-xs font-medium text-emerald-800 mb-1">Exact Calculated Age</p>
            <div className="flex flex-wrap items-baseline gap-4 tabular-nums">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-950">
                {result.years} <span className="text-lg font-semibold text-emerald-800">Years</span>
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold text-emerald-900">
                {result.months} <span className="text-base font-semibold text-emerald-800">Months</span>
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold text-emerald-900">
                {result.days} <span className="text-base font-semibold text-emerald-800">Days</span>
              </span>
            </div>
            <p className="text-xs text-emerald-800 mt-2">
              Born on <strong className="font-semibold">{result.birthWeekday}</strong> ·{" "}
              {result.isBirthdayToday
                ? "Happy Birthday! Today is the anniversary date."
                : `Next birthday in ${result.nextBirthdayMonths} months and ${result.nextBirthdayDays} days.`}
            </p>
          </div>

          {/* Detailed breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-xs text-slate-500">Total Months</p>
              <p className="font-mono text-lg font-bold text-slate-900 mt-0.5">
                {result.totalMonths.toLocaleString()}
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-xs text-slate-500">Total Weeks</p>
              <p className="font-mono text-lg font-bold text-slate-900 mt-0.5">
                {result.totalWeeks.toLocaleString()}
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-xs text-slate-500">Total Days</p>
              <p className="font-mono text-lg font-bold text-slate-900 mt-0.5">
                {result.totalDays.toLocaleString()}
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
              <p className="text-xs text-slate-500">Total Hours</p>
              <p className="font-mono text-lg font-bold text-slate-900 mt-0.5">
                {result.totalHours.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Pakistan Govt Job Eligibility Quick Check */}
          <div className="border-t border-slate-200 pt-5">
            <h2 className="font-display text-sm font-bold text-slate-900 mb-3">
              Pakistan Govt Job Age Eligibility Quick Check (PPSC / FPSC / CSS)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              {[
                { label: "CSS / FPSC Standard (Max 30 yrs)", max: 30 },
                { label: "PPSC General Posts (Max 28 yrs)", max: 28 },
                { label: "With 5-Yr Age Relaxation (Max 35 yrs)", max: 35 },
              ].map((rule) => {
                const eligible =
                  result.years < rule.max ||
                  (result.years === rule.max && result.months === 0 && result.days === 0);
                return (
                  <div
                    key={rule.label}
                    className={`p-3 rounded-lg border ${
                      eligible
                        ? "border-emerald-200 bg-emerald-50/50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <p className="text-xs font-medium text-slate-700">{rule.label}</p>
                    <p
                      className={`text-xs font-semibold mt-1 ${
                        eligible ? "text-emerald-800" : "text-rose-700"
                      }`}
                    >
                      {eligible ? "Eligible by Date" : "Exceeds Age Cutoff"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
