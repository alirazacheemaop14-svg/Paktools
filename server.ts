import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "2mb" }));

interface CachedRates {
  base: string;
  rates: Record<string, number>;
  updatedAt: string;
  fetchedAtMs: number;
  source: string;
}

let ratesCache: CachedRates | null = null;
const RATES_TTL_MS = 30 * 60 * 1000;

const SUPPORTED_CURRENCIES = ["PKR", "USD", "SAR", "AED", "GBP", "EUR", "CAD", "AUD", "QAR", "KWD"];

app.get("/api/rates", async (_req: Request, res: Response) => {
  try {
    const now = Date.now();
    if (ratesCache && now - ratesCache.fetchedAtMs < RATES_TTL_MS) {
      res.json(ratesCache);
      return;
    }

    const upstream = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok) {
      throw new Error(`Exchange rate feed returned HTTP ${upstream.status}`);
    }
    const data = (await upstream.json()) as {
      result?: string;
      time_last_update_utc?: string;
      rates?: Record<string, number>;
    };

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid exchange rate feed response");
    }

    const filteredRates: Record<string, number> = {};
    for (const code of SUPPORTED_CURRENCIES) {
      if (typeof data.rates[code] === "number") {
        filteredRates[code] = data.rates[code];
      }
    }

    ratesCache = {
      base: "USD",
      rates: filteredRates,
      updatedAt: data.time_last_update_utc || new Date().toUTCString(),
      fetchedAtMs: now,
      source: "ExchangeRate-API Live Market Feed",
    };

    res.json(ratesCache);
  } catch (err) {
    if (ratesCache) {
      res.json({
        ...ratesCache,
        source: `${ratesCache.source} (Cached)`,
      });
      return;
    }
    const message = err instanceof Error ? err.message : "Failed to fetch live exchange rates";
    res.status(502).json({ error: message });
  }
});

app.post("/api/translate", async (req: Request, res: Response) => {
  try {
    const { text, direction } = req.body as {
      text?: string;
      direction?: "ur-to-en" | "roman-to-en" | "en-to-ur";
    };

    if (!text || typeof text !== "string" || !text.trim()) {
      res.status(400).json({ error: "Please enter text to translate." });
      return;
    }

    if (text.length > 4000) {
      res.status(400).json({ error: "Maximum 4,000 characters allowed per translation." });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: "Translation service is not configured yet. Please ensure GEMINI_API_KEY is available in Settings > Secrets.",
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const mode = direction || "ur-to-en";
    let systemInstruction =
      "You are a professional bilingual Urdu and English translator for Pakistani users. Translate accurately, naturally, and respectfully while preserving meaning and tone.";
    let prompt = "";

    if (mode === "ur-to-en") {
      prompt = `Translate the following Urdu script text into clear, natural English. Also provide the Roman Urdu transliteration of the original Urdu text and a short optional cultural/grammar note if helpful.\n\nText:\n${text.trim()}`;
    } else if (mode === "roman-to-en") {
      prompt = `Translate the following Roman Urdu (Urdu written in Latin script, e.g. 'Aap kaise hain') into clear, natural English. Also provide the proper Urdu Nastaliq script version of the input text in romanUrdu field (or standard Urdu script in urduScript).\n\nText:\n${text.trim()}`;
    } else {
      prompt = `Translate the following English text into natural, polite Urdu (in proper Urdu script). Also provide its Roman Urdu transliteration so anyone can read it easily.\n\nText:\n${text.trim()}`;
    }

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            translatedText: {
              type: "string",
              description: "The primary translated output text.",
            },
            romanUrdu: {
              type: "string",
              description: "Roman Urdu transliteration for easy reading.",
            },
            urduScript: {
              type: "string",
              description: "Proper Urdu script when applicable.",
            },
            usageNote: {
              type: "string",
              description: "Brief 1-sentence helpful context or tone note in simple English.",
            },
          },
          required: ["translatedText"],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: "No translation output was returned. Please try again." });
      return;
    }

    const parsed = JSON.parse(raw) as {
      translatedText: string;
      romanUrdu?: string;
      urduScript?: string;
      usageNote?: string;
    };

    res.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Translation failed";
    const status = message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED") ? 403 : 500;
    res.status(status).json({ error: message });
  }
});

const ALLOWED_YT_QUALITIES = new Set(["maxresdefault", "sddefault", "hqdefault", "mqdefault"]);

app.get("/api/download-thumbnail", async (req: Request, res: Response) => {
  try {
    const videoId = String(req.query.videoId || "");
    const quality = String(req.query.quality || "maxresdefault");

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      res.status(400).json({ error: "Invalid YouTube video ID." });
      return;
    }

    if (!ALLOWED_YT_QUALITIES.has(quality)) {
      res.status(400).json({ error: "Invalid thumbnail quality requested." });
      return;
    }

    const ytUrl = `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
    const upstream = await fetch(ytUrl, { signal: AbortSignal.timeout(8000) });

    if (!upstream.ok) {
      res.status(404).json({ error: "Thumbnail resolution not available for this video." });
      return;
    }

    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="paktools-yt-${videoId}-${quality}.jpg"`
    );
    res.send(buffer);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to download thumbnail";
    res.status(502).json({ error: message });
  }
});

app.post("/api/contact", (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    res.status(400).json({ error: "Please fill in your name, email, and message." });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }

  const referenceId = `PK-${Date.now().toString(36).toUpperCase()}`;
  res.json({
    ok: true,
    referenceId,
    subject: subject?.trim() || "General Inquiry",
    receivedAt: new Date().toISOString(),
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PakTools.pk server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
