import { useState } from "react";
import { ArrowLeftRight, Check, Copy, Loader2, Volume2 } from "lucide-react";

type Direction = "ur-to-en" | "roman-to-en" | "en-to-ur";

interface TranslationResult {
  translatedText: string;
  romanUrdu?: string;
  urduScript?: string;
  usageNote?: string;
}

const SAMPLES: Record<Direction, string> = {
  "ur-to-en": "السلام علیکم! مجھے اپنی سی وی اور جاب ایپلیکیشن کے لیے انگریزی میں مدد چاہیے۔",
  "roman-to-en": "Assalam-o-Alaikum, mujhe client ko ek professional project proposal bhejna hai.",
  "en-to-ur": "Thank you for considering my application for the Software Engineer role in Lahore.",
};

export function UrduToEnglishTranslatorTool() {
  const [direction, setDirection] = useState<Direction>("ur-to-en");
  const [inputText, setInputText] = useState(SAMPLES["ur-to-en"]);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleDirectionChange = (next: Direction) => {
    setDirection(next);
    setResult(null);
    setError("");
    if (
      !inputText.trim() ||
      Object.values(SAMPLES).includes(inputText.trim())
    ) {
      setInputText(SAMPLES[next]);
    }
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError("Please enter some text to translate.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, direction }),
      });
      const json = (await res.json()) as TranslationResult & { error?: string };
      if (!res.ok || json.error) {
        throw new Error(json.error || "Translation failed. Please try again.");
      }
      setResult(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Translation error");
    } finally {
      setLoading(false);
    }
  };

  const copyTranslation = async () => {
    if (!result?.translatedText) return;
    await navigator.clipboard.writeText(result.translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const speakResult = () => {
    if (!result?.translatedText || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(result.translatedText);
    utterance.lang = direction === "en-to-ur" ? "ur-PK" : "en-US";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      {/* Direction Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: "ur-to-en", label: "Urdu (اردو) → English" },
              { id: "roman-to-en", label: "Roman Urdu → English" },
              { id: "en-to-ur", label: "English → Urdu (اردو)" },
            ] as { id: Direction; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleDirectionChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                direction === tab.id ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            handleDirectionChange(direction === "en-to-ur" ? "ur-to-en" : "en-to-ur")
          }
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          Swap Language
        </button>
      </div>

      {/* Input / Output Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="trans-input" className="text-xs font-semibold text-slate-700">
              Source Text
            </label>
            <button
              type="button"
              onClick={() => setInputText(SAMPLES[direction])}
              className="text-xs font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              Load Sample
            </button>
          </div>
          <textarea
            id="trans-input"
            rows={7}
            dir={direction === "ur-to-en" ? "rtl" : "ltr"}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Yahan apna text likhein ya paste karein..."
            className={`w-full p-4 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
              direction === "ur-to-en" ? "font-urdu text-base" : ""
            }`}
          />
          <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
            {inputText.length} / 4000 characters
          </p>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-slate-700">Translated Output</span>
            {result?.translatedText && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={speakResult}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-emerald-800 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Listen
                </button>
                <button
                  type="button"
                  onClick={copyTranslation}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            )}
          </div>

          <div
            dir={direction === "en-to-ur" ? "rtl" : "ltr"}
            className={`flex-1 min-h-[188px] p-4 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 ${
              direction === "en-to-ur" ? "font-urdu text-base" : "text-sm leading-relaxed"
            }`}
          >
            {loading ? (
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
                Translating...
              </div>
            ) : result?.translatedText ? (
              result.translatedText
            ) : (
              <span className="text-slate-400 text-sm">
                Click "Translate Now" to view your translation here.
              </span>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}

      {result && (result.romanUrdu || result.urduScript || result.usageNote) && (
        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-xs text-slate-700">
          {result.romanUrdu && (
            <p>
              <strong className="text-emerald-950">Roman Urdu:</strong> {result.romanUrdu}
            </p>
          )}
          {result.urduScript && (
            <p dir="rtl" className="font-urdu text-sm text-slate-900">
              <strong className="font-sans text-xs text-emerald-950">Urdu Script: </strong>
              {result.urduScript}
            </p>
          )}
          {result.usageNote && (
            <p className="text-slate-600">
              <strong className="text-emerald-950">Tip:</strong> {result.usageNote}
            </p>
          )}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleTranslate}
          disabled={loading}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          Translate Now
        </button>
      </div>
    </div>
  );
}
