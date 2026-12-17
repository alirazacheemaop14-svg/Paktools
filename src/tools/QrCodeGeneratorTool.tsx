import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";

type QrMode = "url" | "text" | "whatsapp" | "wifi";

export function QrCodeGeneratorTool() {
  const [mode, setMode] = useState<QrMode>("url");
  const [urlVal, setUrlVal] = useState("https://paktools.pk");
  const [textVal, setTextVal] = useState("Salam Pakistan! Welcome to PakTools.pk");
  const [waNumber, setWaNumber] = useState("923001234567");
  const [waMessage, setWaMessage] = useState("Assalam-o-Alaikum, I saw your QR code.");
  const [wifiSsid, setWifiSsid] = useState("Home-Fiber-5G");
  const [wifiPassword, setWifiPassword] = useState("Pakistan2026");
  const [wifiEnc, setWifiEnc] = useState<"WPA" | "WEP" | "nopass">("WPA");

  const [fgColor, setFgColor] = useState("#064e3b");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState(320);
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");

  const [pngUrl, setPngUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const payload = (() => {
    if (mode === "url") return urlVal.trim() || "https://paktools.pk";
    if (mode === "text") return textVal.trim() || "PakTools.pk";
    if (mode === "whatsapp") {
      const cleanNum = waNumber.replace(/[^0-9]/g, "");
      const msg = encodeURIComponent(waMessage.trim());
      return `https://wa.me/${cleanNum}${msg ? `?text=${msg}` : ""}`;
    }
    return `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiPassword};;`;
  })();

  useEffect(() => {
    let active = true;
    const generate = async () => {
      try {
        setErrorMsg("");
        const dataUrl = await QRCode.toDataURL(payload, {
          width: size,
          margin: 2,
          errorCorrectionLevel: ecLevel,
          color: {
            dark: fgColor,
            light: bgColor,
          },
        });
        const svg = await QRCode.toString(payload, {
          type: "svg",
          width: size,
          margin: 2,
          errorCorrectionLevel: ecLevel,
          color: {
            dark: fgColor,
            light: bgColor,
          },
        });
        if (active) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
        }
      } catch (err) {
        if (active) {
          setErrorMsg(err instanceof Error ? err.message : "Could not generate QR code.");
        }
      }
    };
    generate();
    return () => {
      active = false;
    };
  }, [payload, size, ecLevel, fgColor, bgColor]);

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `paktools-qr-${mode}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {/* Mode Tabs */}
      <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
        {(
          [
            { id: "url", label: "Website URL" },
            { id: "whatsapp", label: "WhatsApp Link" },
            { id: "wifi", label: "WiFi Password" },
            { id: "text", label: "Plain Text" },
          ] as { id: QrMode; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === tab.id
                ? "bg-white text-emerald-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Form Inputs */}
        <div className="md:col-span-7 space-y-4">
          {mode === "url" && (
            <div>
              <label htmlFor="qr-url" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Website or Portfolio URL
              </label>
              <input
                id="qr-url"
                type="url"
                value={urlVal}
                onChange={(e) => setUrlVal(e.target.value)}
                placeholder="https://example.pk"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          )}

          {mode === "text" && (
            <div>
              <label htmlFor="qr-text" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Text Content
              </label>
              <textarea
                id="qr-text"
                rows={4}
                value={textVal}
                onChange={(e) => setTextVal(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          )}

          {mode === "whatsapp" && (
            <div className="space-y-3">
              <div>
                <label htmlFor="wa-num" className="block text-sm font-semibold text-slate-800 mb-1">
                  WhatsApp Number (with 92 country code, no +)
                </label>
                <input
                  id="wa-num"
                  type="text"
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  placeholder="923001234567"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label htmlFor="wa-msg" className="block text-sm font-semibold text-slate-800 mb-1">
                  Pre-filled Greeting Message
                </label>
                <input
                  id="wa-msg"
                  type="text"
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>
          )}

          {mode === "wifi" && (
            <div className="space-y-3">
              <div>
                <label htmlFor="wifi-ssid" className="block text-sm font-semibold text-slate-800 mb-1">
                  WiFi Network Name (SSID)
                </label>
                <input
                  id="wifi-ssid"
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wifi-pass" className="block text-sm font-semibold text-slate-800 mb-1">
                    WiFi Password
                  </label>
                  <input
                    id="wifi-pass"
                    type="text"
                    value={wifiPassword}
                    onChange={(e) => setWifiPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label htmlFor="wifi-enc" className="block text-sm font-semibold text-slate-800 mb-1">
                    Security Type
                  </label>
                  <select
                    id="wifi-enc"
                    value={wifiEnc}
                    onChange={(e) => setWifiEnc(e.target.value as "WPA" | "WEP" | "nopass")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">No Password</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Customization */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200">
            <div>
              <label htmlFor="qr-fg" className="block text-xs font-semibold text-slate-700 mb-1">
                QR Color
              </label>
              <input
                id="qr-fg"
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-300 cursor-pointer"
              />
            </div>
            <div>
              <label htmlFor="qr-bg" className="block text-xs font-semibold text-slate-700 mb-1">
                Background
              </label>
              <input
                id="qr-bg"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-300 cursor-pointer"
              />
            </div>
            <div>
              <label htmlFor="qr-size" className="block text-xs font-semibold text-slate-700 mb-1">
                Size (px)
              </label>
              <select
                id="qr-size"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full h-9 px-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                <option value={256}>256 × 256</option>
                <option value={320}>320 × 320</option>
                <option value={512}>512 × 512</option>
              </select>
            </div>
            <div>
              <label htmlFor="qr-ec" className="block text-xs font-semibold text-slate-700 mb-1">
                Correction
              </label>
              <select
                id="qr-ec"
                value={ecLevel}
                onChange={(e) => setEcLevel(e.target.value as "L" | "M" | "Q" | "H")}
                className="w-full h-9 px-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live QR Preview */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-5 rounded-xl border border-slate-200 bg-slate-50">
          {errorMsg ? (
            <p className="text-sm text-rose-700">{errorMsg}</p>
          ) : pngUrl ? (
            <>
              <img
                src={pngUrl}
                alt="Generated QR Code"
                className="w-52 h-52 object-contain rounded-lg border border-slate-200 bg-white p-2"
              />
              <div className="flex items-center gap-2 mt-4 w-full">
                <a
                  href={pngUrl}
                  download={`paktools-qr-${mode}.png`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  PNG
                </a>
                <button
                  type="button"
                  onClick={downloadSvg}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  SVG
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
