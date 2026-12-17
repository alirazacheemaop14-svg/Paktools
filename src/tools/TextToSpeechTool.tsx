import { useEffect, useState } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";

export function TextToSpeechTool() {
  const [text, setText] = useState(
    "Assalam-o-Alaikum Pakistan! Welcome to PakTools.pk. Type or paste any English or Urdu text here and press Play to hear it spoken clearly."
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [status, setStatus] = useState<"idle" | "speaking" | "paused">("idle");
  const [supported] = useState(() => typeof window !== "undefined" && "speechSynthesis" in window);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      const sorted = [...list].sort((a, b) => {
        const aPref = a.lang.startsWith("ur") || a.lang.startsWith("en") ? 0 : 1;
        const bPref = b.lang.startsWith("ur") || b.lang.startsWith("en") ? 0 : 1;
        return aPref - bPref || a.name.localeCompare(b.name);
      });
      setVoices(sorted);
      if (sorted.length > 0 && !selectedVoiceUri) {
        const defaultVoice =
          sorted.find((v) => v.lang.startsWith("en-GB") || v.lang.startsWith("en-US")) || sorted[0];
        setSelectedVoiceUri(defaultVoice.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [supported, selectedVoiceUri]);

  const handlePlay = () => {
    if (!supported || !text.trim()) return;
    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("speaking");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const chosen = voices.find((v) => v.voiceURI === selectedVoiceUri);
    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onend = () => setStatus("idle");
    utterance.onerror = () => setStatus("idle");
    setStatus("speaking");
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setStatus("paused");
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus("idle");
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      {!supported && (
        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
          Your current browser does not support Web Speech Synthesis. Try Chrome, Edge, or Safari.
        </div>
      )}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <label htmlFor="tts-text" className="text-sm font-semibold text-slate-800">
            Text to Read Aloud
          </label>
          <div className="flex gap-3 text-xs">
            <button
              type="button"
              onClick={() =>
                setText(
                  "Good morning! Thank you for reviewing my resume. I am excited to contribute my skills to your engineering team."
                )
              }
              className="text-emerald-700 hover:text-emerald-800 font-medium cursor-pointer"
            >
              English Sample
            </button>
            <button
              type="button"
              onClick={() => setText("پاکستان زندہ باد۔ محنت اور لگن سے ہر کامیابی ممکن ہے۔")}
              className="text-emerald-700 hover:text-emerald-800 font-medium cursor-pointer"
            >
              Urdu Sample
            </button>
          </div>
        </div>
        <textarea
          id="tts-text"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Yahan English ya Urdu text likhein..."
          className="w-full p-4 rounded-xl border border-slate-300 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      {/* Voice & Speed Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="tts-voice" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Voice ({voices.length} installed)
          </label>
          <select
            id="tts-voice"
            value={selectedVoiceUri}
            onChange={(e) => setSelectedVoiceUri(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {voices.length === 0 ? (
              <option value="">Default System Voice</option>
            ) : (
              voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <div className="flex justify-between mb-1.5">
            <label htmlFor="tts-rate" className="text-xs font-semibold text-slate-700">
              Speed
            </label>
            <span className="font-mono text-xs font-bold text-emerald-800 tabular-nums">
              {rate.toFixed(1)}x
            </span>
          </div>
          <input
            id="tts-rate"
            type="range"
            min={0.5}
            max={2}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-emerald-700 mt-1"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1.5">
            <label htmlFor="tts-pitch" className="text-xs font-semibold text-slate-700">
              Pitch
            </label>
            <span className="font-mono text-xs font-bold text-emerald-800 tabular-nums">
              {pitch.toFixed(1)}
            </span>
          </div>
          <input
            id="tts-pitch"
            type="range"
            min={0.5}
            max={1.5}
            step={0.1}
            value={pitch}
            onChange={(e) => setPitch(Number(e.target.value))}
            className="w-full accent-emerald-700 mt-1"
          />
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Volume2 className="w-4 h-4 text-emerald-700" />
          <span>
            Status:{" "}
            <strong className="text-slate-900">
              {status === "speaking" ? "Speaking" : status === "paused" ? "Paused" : "Ready"}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {status === "speaking" ? (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
            >
              <Pause className="w-4 h-4" />
              Pause
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              disabled={!supported || !text.trim()}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
            >
              <Play className="w-4 h-4" />
              {status === "paused" ? "Resume" : "Speak Text"}
            </button>
          )}
          <button
            type="button"
            onClick={handleStop}
            disabled={status === "idle"}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" />
            Stop
          </button>
        </div>
      </div>
    </div>
  );
}
