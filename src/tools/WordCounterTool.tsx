import { useMemo, useState } from "react";
import { Check, Copy, Trash2 } from "lucide-react";

const STOP_WORDS = new Set([
  "the", "and", "is", "in", "to", "of", "a", "for", "on", "with", "as", "by", "at", "from", "that", "this", "it", "or", "an", "are", "was", "be", "ka", "ki", "ke", "aur", "hai", "hain", "mein", "ko", "se",
]);

export function WordCounterTool() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const wordsList = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const words = wordsList.length;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = trimmed
      ? trimmed.split(/[.!?۔]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;

    const readingMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));
    const speakingMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 130));

    const freq = new Map<string, number>();
    for (const raw of wordsList) {
      const clean = raw.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
      if (clean.length >= 3 && !STOP_WORDS.has(clean)) {
        freq.set(clean, (freq.get(clean) || 0) + 1);
      }
    }
    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      words,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingMinutes,
      speakingMinutes,
      topKeywords,
    };
  }, [text]);

  const toTitleCase = (input: string) =>
    input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      {/* Live counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 tabular-nums">
        {[
          { label: "Words", val: stats.words },
          { label: "Characters", val: stats.charsWithSpaces },
          { label: "No Spaces", val: stats.charsNoSpaces },
          { label: "Sentences", val: stats.sentences },
          { label: "Paragraphs", val: stats.paragraphs },
          { label: "Read Time", val: `${stats.readingMinutes} min` },
        ].map((item) => (
          <div
            key={item.label}
            className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-center"
          >
            <p className="font-mono text-xl font-bold text-emerald-800">{item.val}</p>
            <p className="text-xs text-slate-600 mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Textarea */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="word-counter-textarea" className="text-sm font-semibold text-slate-800">
            Paste or Type Your Text (English or Urdu)
          </label>
          <button
            type="button"
            onClick={() =>
              setText(
                "Pakistan has a fast-growing community of students, software engineers, and freelancers working across Lahore, Karachi, Islamabad, and Peshawar.\n\nWriting clear proposals and structured essays helps you win international remote projects and academic scholarships."
              )
            }
            className="text-xs font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            Load Sample Text
          </button>
        </div>
        <textarea
          id="word-counter-textarea"
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Yahan apna essay, Upwork proposal, blog post, ya assignment paste karein..."
          className="w-full p-4 rounded-xl border border-slate-300 text-slate-900 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
        />
      </div>

      {/* Formatting Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setText((t) => t.toUpperCase())}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            UPPERCASE
          </button>
          <button
            type="button"
            onClick={() => setText((t) => t.toLowerCase())}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            lowercase
          </button>
          <button
            type="button"
            onClick={() => setText((t) => toTitleCase(t))}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            Title Case
          </button>
          <button
            type="button"
            onClick={() => setText((t) => t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim())}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            Clean Extra Spaces
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy Text"}
          </button>
          <button
            type="button"
            onClick={() => setText("")}
            disabled={!text}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-40 text-slate-700 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Keyword Density & Speaking Time */}
      <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
        <div>
          <span className="font-semibold text-slate-800">Estimated Speaking Time:</span>{" "}
          <span className="tabular-nums font-mono">{stats.speakingMinutes} min</span> (at 130 wpm)
        </div>
        {stats.topKeywords.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-800">Top Words:</span>
            {stats.topKeywords.map(([word, count], idx) => (
              <span key={word}>
                {word} ({count}){idx < stats.topKeywords.length - 1 ? " ·" : ""}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
