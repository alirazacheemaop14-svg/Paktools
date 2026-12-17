import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, RefreshCw } from "lucide-react";

interface RatesResponse {
  base: string;
  rates: Record<string, number>;
  updatedAt: string;
  source: string;
}

const CURRENCY_LABELS: Record<string, string> = {
  PKR: "Pakistani Rupee (PKR)",
  USD: "US Dollar (USD)",
  SAR: "Saudi Riyal (SAR)",
  AED: "UAE Dirham (AED)",
  GBP: "British Pound (GBP)",
  EUR: "Euro (EUR)",
  CAD: "Canadian Dollar (CAD)",
  AUD: "Australian Dollar (AUD)",
  QAR: "Qatari Riyal (QAR)",
  KWD: "Kuwaiti Dinar (KWD)",
};

const QUICK_AMOUNTS = [10, 50, 100, 500, 1000, 5000];

export function CurrencyConverterTool() {
  const [amount, setAmount] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");
  const [data, setData] = useState<RatesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/rates");
      const json = (await res.json()) as RatesResponse & { error?: string };
      if (!res.ok || json.error) {
        throw new Error(json.error || "Unable to fetch live rates");
      }
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load exchange rates");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  const currencies = useMemo(() => {
    if (!data?.rates) return Object.keys(CURRENCY_LABELS);
    return Object.keys(data.rates);
  }, [data]);

  const numericAmount = parseFloat(amount) || 0;

  const convertedValue = useMemo(() => {
    if (!data?.rates?.[fromCurrency] || !data?.rates?.[toCurrency]) return null;
    const inUsd = numericAmount / data.rates[fromCurrency];
    return inUsd * data.rates[toCurrency];
  }, [data, fromCurrency, toCurrency, numericAmount]);

  const unitRate = useMemo(() => {
    if (!data?.rates?.[fromCurrency] || !data?.rates?.[toCurrency]) return null;
    return data.rates[toCurrency] / data.rates[fromCurrency];
  }, [data, fromCurrency, toCurrency]);

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {error && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 text-sm text-rose-800">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchRates}
            className="px-3 py-1.5 rounded-md bg-rose-700 text-white text-xs font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Converter */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
        <div className="md:col-span-3">
          <label htmlFor="curr-amount" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Amount
          </label>
          <input
            id="curr-amount"
            type="number"
            min={0}
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-base font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="curr-from" className="block text-xs font-semibold text-slate-700 mb-1.5">
            From Currency
          </label>
          <select
            id="curr-from"
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {currencies.map((code) => (
              <option key={code} value={code}>
                {CURRENCY_LABELS[code] || code}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            aria-label="Swap currencies"
            onClick={swapCurrencies}
            className="w-10 h-10 rounded-lg border border-slate-300 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div className="md:col-span-4">
          <label htmlFor="curr-to" className="block text-xs font-semibold text-slate-700 mb-1.5">
            To Currency
          </label>
          <select
            id="curr-to"
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {currencies.map((code) => (
              <option key={code} value={code}>
                {CURRENCY_LABELS[code] || code}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Banner */}
      <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-800">
            {numericAmount.toLocaleString()} {fromCurrency} equals
          </p>
          {loading ? (
            <div className="h-9 w-48 bg-emerald-200/60 animate-pulse rounded mt-1" />
          ) : convertedValue !== null ? (
            <p className="font-mono text-3xl font-extrabold text-emerald-950 tabular-nums mt-1">
              {convertedValue.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              <span className="text-lg font-bold text-emerald-800">{toCurrency}</span>
            </p>
          ) : (
            <p className="text-sm text-slate-600 mt-1">Unavailable</p>
          )}
          {unitRate !== null && (
            <p className="text-xs text-emerald-800 font-mono tabular-nums mt-1">
              1 {fromCurrency} = {unitRate.toFixed(4)} {toCurrency}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={fetchRates}
          disabled={loading}
          className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-100/50 text-xs font-semibold text-emerald-900 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Live Rate
        </button>
      </div>

      {/* Quick Conversion Table */}
      {data?.rates && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm font-bold text-slate-900">
              Quick Conversion Table ({fromCurrency} → {toCurrency})
            </h2>
            <span className="text-xs text-slate-500">
              {data.source} · Updated {new Date(data.updatedAt).toLocaleDateString()}
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-sm text-left tabular-nums">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">{fromCurrency} Amount</th>
                  <th className="py-2.5 px-4 font-semibold text-right">{toCurrency} Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {QUICK_AMOUNTS.map((val) => {
                  const res = unitRate ? val * unitRate : 0;
                  return (
                    <tr key={val} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4 font-mono font-medium text-slate-800">
                        {val.toLocaleString()} {fromCurrency}
                      </td>
                      <td className="py-2.5 px-4 font-mono font-semibold text-emerald-800 text-right">
                        {res.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{" "}
                        {toCurrency}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
