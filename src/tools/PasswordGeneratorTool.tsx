import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Copy, RefreshCw, ShieldCheck } from "lucide-react";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{}|;:,.<>?";
const AMBIGUOUS = /[0O1lI]/g;

const WORDS = [
  "lahore", "karachi", "islamabad", "chitral", "hunza", "khyber", "indus",
  "cedar", "falcon", "emerald", "summit", "river", "beacon", "bright",
  "garden", "shield", "anchor", "harbor", "silver", "forest", "planet",
  "meadow", "horizon", "breeze", "canyon", "valley", "desert", "glacier",
];

function secureRandomInt(max: number): number {
  const arr = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let val = 0;
  do {
    crypto.getRandomValues(arr);
    val = arr[0];
  } while (val >= limit);
  return val % max;
}

export function PasswordGeneratorTool() {
  const [mode, setMode] = useState<"random" | "passphrase">("random");
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNums, setUseNums] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [wordCount, setWordCount] = useState(4);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    if (mode === "passphrase") {
      const picked: string[] = [];
      for (let i = 0; i < wordCount; i++) {
        const w = WORDS[secureRandomInt(WORDS.length)];
        picked.push(w.charAt(0).toUpperCase() + w.slice(1));
      }
      const pin = 10 + secureRandomInt(89);
      setPassword(`${picked.join("-")}-${pin}`);
      setCopied(false);
      return;
    }

    let pool = "";
    const required: string[] = [];
    const strip = (s: string) => (excludeAmbiguous ? s.replace(AMBIGUOUS, "") : s);

    if (useUpper) {
      const s = strip(UPPER);
      pool += s;
      required.push(s[secureRandomInt(s.length)]);
    }
    if (useLower) {
      const s = strip(LOWER);
      pool += s;
      required.push(s[secureRandomInt(s.length)]);
    }
    if (useNums) {
      const s = strip(NUMS);
      pool += s;
      required.push(s[secureRandomInt(s.length)]);
    }
    if (useSymbols) {
      pool += SYMBOLS;
      required.push(SYMBOLS[secureRandomInt(SYMBOLS.length)]);
    }

    if (!pool) {
      const fallback = strip(LOWER);
      pool = fallback;
      required.push(fallback[secureRandomInt(fallback.length)]);
    }

    const chars = [...required];
    while (chars.length < length) {
      chars.push(pool[secureRandomInt(pool.length)]);
    }

    // Fisher-Yates shuffle with CSPRNG
    for (let i = chars.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    setPassword(chars.join(""));
    setCopied(false);
  }, [mode, length, useUpper, useLower, useNums, useSymbols, excludeAmbiguous, wordCount]);

  useEffect(() => {
    generate();
  }, [generate]);

  const strength = useMemo(() => {
    if (mode === "passphrase") {
      const bits = Math.round(wordCount * Math.log2(WORDS.length) + 6);
      return {
        bits,
        label: bits >= 32 ? "Very Strong" : "Strong",
        color: "text-emerald-800 bg-emerald-50 border-emerald-200",
      };
    }
    let poolSize = 0;
    if (useUpper) poolSize += excludeAmbiguous ? 24 : 26;
    if (useLower) poolSize += excludeAmbiguous ? 24 : 26;
    if (useNums) poolSize += excludeAmbiguous ? 8 : 10;
    if (useSymbols) poolSize += SYMBOLS.length;
    if (poolSize === 0) poolSize = 26;

    const bits = Math.round(length * Math.log2(poolSize));
    if (bits < 45) {
      return { bits, label: "Weak", color: "text-rose-800 bg-rose-50 border-rose-200" };
    }
    if (bits < 65) {
      return { bits, label: "Fair", color: "text-amber-800 bg-amber-50 border-amber-200" };
    }
    if (bits < 90) {
      return { bits, label: "Strong", color: "text-emerald-800 bg-emerald-50 border-emerald-200" };
    }
    return { bits, label: "Very Strong", color: "text-emerald-900 bg-emerald-100 border-emerald-300" };
  }, [mode, length, useUpper, useLower, useNums, useSymbols, excludeAmbiguous, wordCount]);

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {/* Mode Switch */}
      <div className="inline-flex p-1 bg-slate-100 rounded-lg">
        <button
          type="button"
          onClick={() => setMode("random")}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            mode === "random" ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
          }`}
        >
          Random Characters
        </button>
        <button
          type="button"
          onClick={() => setMode("passphrase")}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            mode === "passphrase" ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
          }`}
        >
          Easy-to-Read Passphrase
        </button>
      </div>

      {/* Password Display Box */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="font-mono text-lg sm:text-xl font-bold text-slate-900 break-all tracking-wide select-all">
          {password}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={generate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate
          </button>
          <button
            type="button"
            onClick={copyPassword}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {/* Strength indicator */}
      <div className={`px-4 py-2.5 rounded-lg border flex items-center justify-between text-xs font-semibold ${strength.color}`}>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Strength: {strength.label}
        </span>
        <span className="font-mono tabular-nums">{strength.bits} bits of entropy</span>
      </div>

      {/* Controls */}
      {mode === "random" ? (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="pw-len" className="text-sm font-semibold text-slate-800">
                Password Length
              </label>
              <span className="font-mono text-sm font-bold text-emerald-800 tabular-nums">
                {length} characters
              </span>
            </div>
            <input
              id="pw-len"
              type="range"
              min={6}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              { label: "Uppercase Letters (A–Z)", checked: useUpper, set: setUseUpper },
              { label: "Lowercase Letters (a–z)", checked: useLower, set: setUseLower },
              { label: "Numbers (0–9)", checked: useNums, set: setUseNums },
              { label: "Special Symbols (!@#$%)", checked: useSymbols, set: setUseSymbols },
              {
                label: "Exclude Ambiguous (0, O, 1, l, I)",
                checked: excludeAmbiguous,
                set: setExcludeAmbiguous,
              },
            ].map((opt) => (
              <label
                key={opt.label}
                className="flex items-center gap-2.5 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={opt.checked}
                  onChange={(e) => opt.set(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700 rounded"
                />
                <span className="text-slate-800 text-xs sm:text-sm font-medium">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="pp-words" className="text-sm font-semibold text-slate-800">
              Number of Words
            </label>
            <span className="font-mono text-sm font-bold text-emerald-800 tabular-nums">
              {wordCount} words
            </span>
          </div>
          <input
            id="pp-words"
            type="range"
            min={3}
            max={7}
            value={wordCount}
            onChange={(e) => setWordCount(Number(e.target.value))}
            className="w-full accent-emerald-700"
          />
        </div>
      )}
    </div>
  );
}
