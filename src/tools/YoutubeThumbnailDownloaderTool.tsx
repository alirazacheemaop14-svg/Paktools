import { useState } from "react";
import { Check, Copy, Download, Search } from "lucide-react";

function extractVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const vParam = url.searchParams.get("v");
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

    const parts = url.pathname.split("/").filter(Boolean);
    for (const key of ["shorts", "embed", "live", "v"]) {
      const idx = parts.indexOf(key);
      if (idx !== -1 && parts[idx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[idx + 1])) {
        return parts[idx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

const QUALITIES = [
  { key: "maxresdefault", label: "HD Max Resolution", size: "1280 × 720" },
  { key: "sddefault", label: "Standard Definition", size: "640 × 480" },
  { key: "hqdefault", label: "High Quality", size: "480 × 360" },
  { key: "mqdefault", label: "Medium Quality", size: "320 × 180" },
];

export function YoutubeThumbnailDownloaderTool() {
  const [urlInput, setUrlInput] = useState("https://www.youtube.com/watch?v=aqz-KE-bpKQ");
  const [videoId, setVideoId] = useState("aqz-KE-bpKQ");
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [missingMaxRes, setMissingMaxRes] = useState(false);

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractVideoId(urlInput);
    if (!id) {
      setError("Valid YouTube video, Shorts, or youtu.be link paste karein.");
      return;
    }
    setError("");
    setMissingMaxRes(false);
    setVideoId(id);
  };

  const copyUrl = async (key: string, url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1600);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      <form onSubmit={handleExtract} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Paste YouTube video or Shorts URL (e.g. https://youtu.be/...)"
          className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <Search className="w-4 h-4" />
          Get Thumbnails
        </button>
      </form>

      {error && (
        <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}

      {videoId && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {QUALITIES.map((q) => {
            const directUrl = `https://i.ytimg.com/vi/${videoId}/${q.key}.jpg`;
            const downloadHref = `/api/download-thumbnail?videoId=${encodeURIComponent(videoId)}&quality=${encodeURIComponent(q.key)}`;
            const isUnavailable = q.key === "maxresdefault" && missingMaxRes;

            return (
              <div
                key={q.key}
                className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50 flex flex-col"
              >
                <div className="aspect-video bg-slate-100 relative overflow-hidden">
                  <img
                    src={directUrl}
                    alt={`${q.label} YouTube Thumbnail`}
                    referrerPolicy="no-referrer"
                    onLoad={(e) => {
                      if (q.key === "maxresdefault" && e.currentTarget.naturalWidth === 120) {
                        setMissingMaxRes(true);
                      }
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 flex flex-col gap-3 flex-1 justify-between bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{q.label}</p>
                      <p className="text-xs font-mono text-slate-500 tabular-nums">{q.size}</p>
                    </div>
                    {isUnavailable && (
                      <span className="text-[11px] font-medium text-amber-700">
                        Not uploaded in HD
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={downloadHref}
                      download={`paktools-yt-${videoId}-${q.key}.jpg`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download JPG
                    </a>
                    <button
                      type="button"
                      onClick={() => copyUrl(q.key, directUrl)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {copiedKey === q.key ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedKey === q.key ? "Copied" : "Copy URL"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
