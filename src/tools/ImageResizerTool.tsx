import { useEffect, useRef, useState } from "react";
import { Download, Lock, Unlock, Upload } from "lucide-react";

const PRESETS = [
  { label: "Passport Size (413×531)", width: 413, height: 531 },
  { label: "PPSC / FPSC Photo (300×300)", width: 300, height: 300 },
  { label: "YouTube Thumbnail (1280×720)", width: 1280, height: 720 },
  { label: "Instagram Square (1080×1080)", width: 1080, height: 1080 },
  { label: "WhatsApp DP (500×500)", width: 500, height: 500 },
];

export function ImageResizerTool() {
  const [fileName, setFileName] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [origWidth, setOrigWidth] = useState(0);
  const [origHeight, setOrigHeight] = useState(0);
  const [targetWidth, setTargetWidth] = useState(413);
  const [targetHeight, setTargetHeight] = useState(531);
  const [lockRatio, setLockRatio] = useState(true);
  const [format, setFormat] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [quality, setQuality] = useState(88);
  const [previewUrl, setPreviewUrl] = useState("");
  const [outputUrl, setOutputUrl] = useState("");
  const [outputSize, setOutputSize] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select a valid JPG, PNG, or WebP image file.");
      return;
    }
    setErrorMsg("");
    setFileName(file.name.replace(/\.[^.]+$/, ""));
    setOriginalSize(file.size);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        setOrigWidth(img.naturalWidth);
        setOrigHeight(img.naturalHeight);
        setTargetWidth(img.naturalWidth);
        setTargetHeight(img.naturalHeight);
        setPreviewUrl(dataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !previewUrl || targetWidth <= 0 || targetHeight <= 0) return;

    const canvas = document.createElement("canvas");
    canvas.width = Math.min(targetWidth, 6000);
    canvas.height = Math.min(targetHeight, 6000);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let active = true;
    canvas.toBlob(
      (blob) => {
        if (!active || !blob) return;
        setOutputSize(blob.size);
        const url = URL.createObjectURL(blob);
        setOutputUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
      },
      format,
      quality / 100
    );

    return () => {
      active = false;
    };
  }, [previewUrl, targetWidth, targetHeight, format, quality]);

  const handleWidthChange = (w: number) => {
    const safeW = Math.max(1, Math.min(6000, w || 1));
    setTargetWidth(safeW);
    if (lockRatio && origWidth > 0 && origHeight > 0) {
      setTargetHeight(Math.max(1, Math.round((safeW * origHeight) / origWidth)));
    }
  };

  const handleHeightChange = (h: number) => {
    const safeH = Math.max(1, Math.min(6000, h || 1));
    setTargetHeight(safeH);
    if (lockRatio && origWidth > 0 && origHeight > 0) {
      setTargetWidth(Math.max(1, Math.round((safeH * origWidth) / origHeight)));
    }
  };

  const ext = format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg";

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {/* Upload Dropzone */}
      <label
        htmlFor="image-upload-input"
        className="block border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-xl p-7 text-center cursor-pointer transition-colors bg-slate-50/60"
      >
        <input
          id="image-upload-input"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0])}
        />
        <Upload className="w-8 h-8 text-emerald-700 mx-auto mb-2" />
        <p className="text-sm font-semibold text-slate-800">
          Click to upload JPG, PNG, or WebP photo
        </p>
        <p className="text-xs text-slate-500 mt-1">
          100% browser-based resizing — aapki photo server par upload nahi hoti.
        </p>
      </label>

      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {errorMsg}
        </div>
      )}

      {previewUrl && (
        <div className="space-y-6">
          {/* Quick Pakistani Portals Presets */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-2">
              Quick Pakistani Form &amp; Social Presets:
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setLockRatio(false);
                    setTargetWidth(preset.width);
                    setTargetHeight(preset.height);
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50 text-slate-700 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions & Format Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label htmlFor="resize-w" className="block text-xs font-semibold text-slate-700 mb-1">
                Width (px)
              </label>
              <input
                id="resize-w"
                type="number"
                min={1}
                max={6000}
                value={targetWidth}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label htmlFor="resize-h" className="block text-xs font-semibold text-slate-700 mb-1">
                Height (px)
              </label>
              <input
                id="resize-h"
                type="number"
                min={1}
                max={6000}
                value={targetHeight}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label htmlFor="resize-fmt" className="block text-xs font-semibold text-slate-700 mb-1">
                Output Format
              </label>
              <select
                id="resize-fmt"
                value={format}
                onChange={(e) => setFormat(e.target.value as "image/jpeg" | "image/png" | "image/webp")}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="image/jpeg">JPG (Smallest Size)</option>
                <option value="image/png">PNG (Lossless)</option>
                <option value="image/webp">WebP (Modern Web)</option>
              </select>
            </div>

            <div>
              <label htmlFor="resize-q" className="block text-xs font-semibold text-slate-700 mb-1">
                Quality ({quality}%)
              </label>
              <input
                id="resize-q"
                type="range"
                min={10}
                max={100}
                value={quality}
                disabled={format === "image/png"}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-emerald-700 mt-2"
              />
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setLockRatio((r) => !r)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                lockRatio
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              {lockRatio ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              {lockRatio ? "Aspect Ratio Locked" : "Aspect Ratio Unlocked"}
            </button>

            <div className="text-xs text-slate-600 tabular-nums">
              Original: <strong className="font-mono">{origWidth}×{origHeight}</strong> ({(originalSize / 1024).toFixed(1)} KB)
              {" → "}
              Resized: <strong className="font-mono text-emerald-800">{targetWidth}×{targetHeight}</strong> ({(outputSize / 1024).toFixed(1)} KB)
            </div>
          </div>

          {/* Live Output Preview & Download */}
          {outputUrl && (
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={outputUrl}
                  alt="Resized image preview"
                  className="w-24 h-24 object-contain rounded-lg border border-slate-200 bg-white"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Ready to Download</p>
                  <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                    {fileName || "image"}-{targetWidth}x{targetHeight}.{ext} · {(outputSize / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>

              <a
                href={outputUrl}
                download={`${fileName || "paktools-resized"}-${targetWidth}x${targetHeight}.${ext}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                Download Resized Image
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
