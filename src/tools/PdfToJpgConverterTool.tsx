import { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import JSZip from "jszip";
import { Archive, Download, Loader2, Upload } from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface RenderedPage {
  pageNumber: number;
  width: number;
  height: number;
  dataUrl: string;
  sizeBytes: number;
}

export function PdfToJpgConverterTool() {
  const [scale, setScale] = useState(1.5);
  const [quality, setQuality] = useState(90);
  const [fileName, setFileName] = useState("");
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [zipping, setZipping] = useState(false);
  const [error, setError] = useState("");

  const processPdf = async (file: File | undefined) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please select a valid .pdf file.");
      return;
    }

    setError("");
    setPages([]);
    setFileName(file.name.replace(/\.pdf$/i, ""));

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const total = pdf.numPages;
      const rendered: RenderedPage[] = [];

      for (let i = 1; i <= total; i++) {
        setProgress({ current: i, total });
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        }).promise;

        const dataUrl = canvas.toDataURL("image/jpeg", quality / 100);
        const approxBytes = Math.round(((dataUrl.length - "data:image/jpeg;base64,".length) * 3) / 4);

        rendered.push({
          pageNumber: i,
          width: canvas.width,
          height: canvas.height,
          dataUrl,
          sizeBytes: approxBytes,
        });
      }

      setPages(rendered);
      setProgress(null);
    } catch (err) {
      setProgress(null);
      setError(
        err instanceof Error
          ? `Could not convert PDF: ${err.message}`
          : "Could not read this PDF file."
      );
    }
  };

  const downloadAllZip = async () => {
    if (pages.length === 0) return;
    setZipping(true);
    try {
      const zip = new JSZip();
      for (const p of pages) {
        const base64 = p.dataUrl.split(",")[1];
        zip.file(`${fileName || "document"}-page-${p.pageNumber}.jpg`, base64, { base64: true });
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName || "paktools-pdf"}-jpg-pages.zip`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setZipping(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {/* Settings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pdf-scale" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Output Resolution (DPI Scale)
          </label>
          <select
            id="pdf-scale"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value={1}>1x Standard (Fast)</option>
            <option value={1.5}>1.5x Sharp (Recommended)</option>
            <option value={2}>2x High Resolution (Print Ready)</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between mb-1.5">
            <label htmlFor="pdf-quality" className="text-xs font-semibold text-slate-700">
              JPG Quality
            </label>
            <span className="font-mono text-xs font-bold text-emerald-800 tabular-nums">
              {quality}%
            </span>
          </div>
          <input
            id="pdf-quality"
            type="range"
            min={60}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-emerald-700 mt-2"
          />
        </div>
      </div>

      {/* Upload Dropzone */}
      <label
        htmlFor="pdf-upload-input"
        className="block border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-xl p-7 text-center cursor-pointer transition-colors bg-slate-50/60"
      >
        <input
          id="pdf-upload-input"
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => processPdf(e.target.files?.[0])}
        />
        <Upload className="w-8 h-8 text-emerald-700 mx-auto mb-2" />
        <p className="text-sm font-semibold text-slate-800">
          Select PDF file to convert into JPG pages
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Aapki PDF file browser mein hi convert hoti hai — bilkul safe aur private.
        </p>
      </label>

      {error && (
        <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}

      {progress && (
        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-sm text-emerald-900 tabular-nums">
          <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
          Converting page {progress.current} of {progress.total}...
        </div>
      )}

      {pages.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <p className="text-sm font-bold text-slate-900 tabular-nums">
              Converted {pages.length} {pages.length === 1 ? "Page" : "Pages"} Ready
            </p>
            <button
              type="button"
              onClick={downloadAllZip}
              disabled={zipping}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            >
              {zipping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Archive className="w-4 h-4" />}
              Download All Pages (ZIP)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pages.map((p) => (
              <div
                key={p.pageNumber}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col"
              >
                <div className="bg-slate-100 p-3 flex items-center justify-center max-h-64 overflow-hidden">
                  <img
                    src={p.dataUrl}
                    alt={`PDF Page ${p.pageNumber}`}
                    className="max-h-56 w-auto object-contain rounded shadow-sm bg-white"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2 border-t border-slate-200">
                  <div className="tabular-nums">
                    <p className="text-xs font-bold text-slate-900">Page {p.pageNumber}</p>
                    <p className="text-[11px] font-mono text-slate-500">
                      {p.width}×{p.height} · {(p.sizeBytes / 1024).toFixed(0)} KB
                    </p>
                  </div>
                  <a
                    href={p.dataUrl}
                    download={`${fileName || "document"}-page-${p.pageNumber}.jpg`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    JPG
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
