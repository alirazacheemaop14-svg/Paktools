export type ToolCategory =
  | "All"
  | "Career & Docs"
  | "Calculators & Finance"
  | "Image & PDF"
  | "Language & Media";

export interface ToolItem {
  id: string;
  slug: string;
  path: string;
  title: string;
  urduSubtitle: string;
  shortDesc: string;
  category: Exclude<ToolCategory, "All">;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const TOOLS: ToolItem[] = [
  {
    id: "age-calculator",
    slug: "age-calculator",
    path: "/tools/age-calculator",
    title: "Age Calculator",
    urduSubtitle: "Apni sahi umar aur govt job age limit check karein",
    shortDesc: "Calculate exact age in years, months, days, and next birthday countdown for PPSC/FPSC forms.",
    category: "Calculators & Finance",
    seoTitle: "Age Calculator Pakistan – Exact Umar & Job Age Limit | PakTools.pk",
    seoDescription: "Calculate your exact age in years, months, days, and hours. Check PPSC, FPSC, CSS, and NTS age eligibility dates instantly on PakTools.pk.",
    keywords: ["age", "umar", "dob", "birthday", "ppsc", "fpsc", "css", "calculator"],
  },
  {
    id: "word-counter",
    slug: "word-counter",
    path: "/tools/word-counter",
    title: "Word Counter",
    urduSubtitle: "Words, characters aur reading time turant count karein",
    shortDesc: "Count words, characters, sentences, paragraphs, reading time, and convert text case easily.",
    category: "Career & Docs",
    seoTitle: "Free Word Counter & Character Counter Online | PakTools.pk",
    seoDescription: "Count words, characters, sentences, paragraphs, and reading time online. Includes UPPERCASE, lowercase, and Title Case tools for Pakistani writers.",
    keywords: ["word", "character", "count", "essay", "assignment", "text", "case"],
  },
  {
    id: "image-resizer",
    slug: "image-resizer",
    path: "/tools/image-resizer",
    title: "Image Resizer",
    urduSubtitle: "Passport photo aur forms ke liye image resize karein",
    shortDesc: "Resize JPG, PNG, or WebP photos with presets for passport size, NTS/PPSC portals, and YouTube.",
    category: "Image & PDF",
    seoTitle: "Online Image Resizer – Passport & Job Form Size | PakTools.pk",
    seoDescription: "Resize photos online for Pakistani job portals, passport size 35x45mm, YouTube thumbnails, and social media in seconds. 100% private in browser.",
    keywords: ["image", "photo", "resize", "passport", "compress", "jpg", "png"],
  },
  {
    id: "qr-code-generator",
    slug: "qr-code-generator",
    path: "/tools/qr-code-generator",
    title: "QR Code Generator",
    urduSubtitle: "Website, WhatsApp aur WiFi ka QR code banayein",
    shortDesc: "Generate crisp custom QR codes for links, WhatsApp numbers, WiFi passwords, and download PNG/SVG.",
    category: "Image & PDF",
    seoTitle: "Free QR Code Generator – WhatsApp, WiFi & URL | PakTools.pk",
    seoDescription: "Create free high-resolution QR codes for websites, WhatsApp links, WiFi networks, and business cards. Download in PNG or SVG format.",
    keywords: ["qr", "barcode", "whatsapp", "wifi", "link", "svg", "png"],
  },
  {
    id: "resume-cv-maker",
    slug: "resume-cv-maker",
    path: "/tools/resume-cv-maker",
    title: "Resume / CV Maker",
    urduSubtitle: "Pakistan ki jobs ke liye professional PDF CV banayein",
    shortDesc: "Build an ATS-friendly Pakistani job CV with Matric/Inter/BS sections and export clean A4 PDF.",
    category: "Career & Docs",
    seoTitle: "Free Resume & CV Maker Pakistan – Download A4 PDF | PakTools.pk",
    seoDescription: "Create a clean, ATS-friendly Pakistani resume or CV online for free. Includes education, experience, skills, and instant A4 PDF export.",
    keywords: ["cv", "resume", "job", "pdf", "biodata", "karachi", "lahore", "islamabad"],
  },
  {
    id: "bmi-calculator",
    slug: "bmi-calculator",
    path: "/tools/bmi-calculator",
    title: "BMI Calculator",
    urduSubtitle: "Feet, inches aur kg mein sehat aur wazan check karein",
    shortDesc: "Check Body Mass Index using Feet/Inches or cm with WHO and South Asian health ranges.",
    category: "Calculators & Finance",
    seoTitle: "BMI Calculator Pakistan (Feet/Inches & Kg) | PakTools.pk",
    seoDescription: "Calculate your BMI using Feet/Inches or Centimeters and Kilograms. See healthy weight range and South Asian BMI guidelines free.",
    keywords: ["bmi", "weight", "height", "health", "fitness", "feet", "kg"],
  },
  {
    id: "password-generator",
    slug: "password-generator",
    path: "/tools/password-generator",
    title: "Password Generator",
    urduSubtitle: "Banking aur accounts ke liye mazboot password banayein",
    shortDesc: "Generate cryptographically secure random passwords with custom length, symbols, and strength check.",
    category: "Calculators & Finance",
    seoTitle: "Strong Password Generator Online – Secure & Free | PakTools.pk",
    seoDescription: "Generate strong, unbreakable passwords for banking apps, Gmail, and freelancing accounts using secure browser randomness.",
    keywords: ["password", "security", "random", "strong", "generator", "passphrase"],
  },
  {
    id: "currency-converter",
    slug: "currency-converter",
    path: "/tools/currency-converter",
    title: "Currency Converter PKR to USD",
    urduSubtitle: "Live PKR, USD, SAR, AED aur GBP rates check karein",
    shortDesc: "Convert Pakistani Rupee (PKR) to USD, SAR, AED, GBP, and EUR using live market exchange rates.",
    category: "Calculators & Finance",
    seoTitle: "PKR to USD Currency Converter – Live Exchange Rates | PakTools.pk",
    seoDescription: "Check live PKR to USD, SAR, AED, GBP, and EUR exchange rates. Fast bidirectional Pakistani Rupee converter for freelancers and remittances.",
    keywords: ["pkr", "usd", "dollar", "currency", "sar", "aed", "exchange", "rate"],
  },
  {
    id: "urdu-to-english-translator",
    slug: "urdu-to-english-translator",
    path: "/tools/urdu-to-english-translator",
    title: "Urdu to English Translator",
    urduSubtitle: "Urdu aur Roman Urdu ko aasan English mein translate karein",
    shortDesc: "Translate Urdu script, Roman Urdu, and English accurately with Roman Urdu reading support.",
    category: "Language & Media",
    seoTitle: "Urdu to English Translator (Roman Urdu Supported) | PakTools.pk",
    seoDescription: "Translate Urdu and Roman Urdu to natural English or English to Urdu online for free. Helpful for emails, freelancing, and studies.",
    keywords: ["urdu", "english", "translate", "roman urdu", "tarjuma", "meaning"],
  },
  {
    id: "text-to-speech",
    slug: "text-to-speech",
    path: "/tools/text-to-speech",
    title: "Text to Speech",
    urduSubtitle: "Likhe hue text ko aawaz mein sunein (Urdu & English)",
    shortDesc: "Convert written English or Urdu text into clear spoken audio with adjustable speed and pitch.",
    category: "Language & Media",
    seoTitle: "Free Text to Speech Online – Urdu & English Voices | PakTools.pk",
    seoDescription: "Listen to any text read aloud with adjustable speed, pitch, and browser voices in English and Urdu. Great for proofreading and learning.",
    keywords: ["tts", "speech", "voice", "audio", "read aloud", "urdu", "english"],
  },
  {
    id: "youtube-thumbnail-downloader",
    slug: "youtube-thumbnail-downloader",
    path: "/tools/youtube-thumbnail-downloader",
    title: "YouTube Thumbnail Downloader",
    urduSubtitle: "Kisi bhi YouTube video ka HD thumbnail download karein",
    shortDesc: "Extract and download HD (1280x720), SD, and HQ thumbnails from any YouTube or Shorts link.",
    category: "Image & PDF",
    seoTitle: "YouTube Thumbnail Downloader HD 1080p/720p Free | PakTools.pk",
    seoDescription: "Download high-resolution YouTube video and Shorts thumbnails in JPG format instantly. Paste any YouTube link and save HD thumbnails free.",
    keywords: ["youtube", "thumbnail", "download", "hd", "shorts", "image"],
  },
  {
    id: "pdf-to-jpg-converter",
    slug: "pdf-to-jpg-converter",
    path: "/tools/pdf-to-jpg-converter",
    title: "PDF to JPG Converter",
    urduSubtitle: "PDF pages ko saaf JPG images aur ZIP mein badlein",
    shortDesc: "Convert PDF pages into crisp high-DPI JPG images directly in your browser and download as ZIP.",
    category: "Image & PDF",
    seoTitle: "Free PDF to JPG Converter Online – High Quality | PakTools.pk",
    seoDescription: "Convert PDF documents into high-resolution JPG images right in your browser without uploading files. Download single pages or a ZIP bundle.",
    keywords: ["pdf", "jpg", "convert", "image", "zip", "document", "pages"],
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  "All",
  "Career & Docs",
  "Calculators & Finance",
  "Image & PDF",
  "Language & Media",
];

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
