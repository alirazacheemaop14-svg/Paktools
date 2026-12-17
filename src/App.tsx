import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ToolPageShell } from "./components/ToolPageShell";
import { getToolBySlug } from "./data/tools";
import { getBlogBySlug } from "./data/blog";
import { HomePage } from "./pages/HomePage";
import { AllToolsPage } from "./pages/AllToolsPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { AgeCalculatorTool } from "./tools/AgeCalculatorTool";
import { WordCounterTool } from "./tools/WordCounterTool";
import { ImageResizerTool } from "./tools/ImageResizerTool";
import { QrCodeGeneratorTool } from "./tools/QrCodeGeneratorTool";
import { ResumeCvMakerTool } from "./tools/ResumeCvMakerTool";
import { BmiCalculatorTool } from "./tools/BmiCalculatorTool";
import { PasswordGeneratorTool } from "./tools/PasswordGeneratorTool";
import { CurrencyConverterTool } from "./tools/CurrencyConverterTool";
import { UrduToEnglishTranslatorTool } from "./tools/UrduToEnglishTranslatorTool";
import { TextToSpeechTool } from "./tools/TextToSpeechTool";
import { YoutubeThumbnailDownloaderTool } from "./tools/YoutubeThumbnailDownloaderTool";
import { PdfToJpgConverterTool } from "./tools/PdfToJpgConverterTool";

function renderToolComponent(slug: string) {
  switch (slug) {
    case "age-calculator":
      return <AgeCalculatorTool />;
    case "word-counter":
      return <WordCounterTool />;
    case "image-resizer":
      return <ImageResizerTool />;
    case "qr-code-generator":
      return <QrCodeGeneratorTool />;
    case "resume-cv-maker":
      return <ResumeCvMakerTool />;
    case "bmi-calculator":
      return <BmiCalculatorTool />;
    case "password-generator":
      return <PasswordGeneratorTool />;
    case "currency-converter":
      return <CurrencyConverterTool />;
    case "urdu-to-english-translator":
      return <UrduToEnglishTranslatorTool />;
    case "text-to-speech":
      return <TextToSpeechTool />;
    case "youtube-thumbnail-downloader":
      return <YoutubeThumbnailDownloaderTool />;
    case "pdf-to-jpg-converter":
      return <PdfToJpgConverterTool />;
    default:
      return null;
  }
}

export default function App() {
  const [path, setPath] = useState<string>(() => window.location.pathname || "/");

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || "/");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.history.pushState({}, "", to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const normalized = path === "/" ? "/" : path.replace(/\/+$/, "");

  const renderPage = () => {
    if (normalized === "/") {
      return <HomePage navigate={navigate} />;
    }
    if (normalized === "/tools") {
      return <AllToolsPage navigate={navigate} />;
    }
    if (normalized.startsWith("/tools/")) {
      const slug = normalized.replace("/tools/", "");
      const tool = getToolBySlug(slug);
      if (tool) {
        return (
          <ToolPageShell
            tool={tool}
            navigate={navigate}
            fullWidthWorkspace={tool.slug === "resume-cv-maker"}
          >
            {renderToolComponent(tool.slug)}
          </ToolPageShell>
        );
      }
    }
    if (normalized === "/blog") {
      return <BlogPage navigate={navigate} />;
    }
    if (normalized.startsWith("/blog/")) {
      const slug = normalized.replace("/blog/", "");
      const post = getBlogBySlug(slug);
      if (post) {
        return <BlogPostPage post={post} navigate={navigate} />;
      }
    }
    if (normalized === "/about") {
      return <AboutPage navigate={navigate} />;
    }
    if (normalized === "/contact") {
      return <ContactPage />;
    }
    if (normalized === "/privacy-policy") {
      return <PrivacyPolicyPage />;
    }

    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">Page Not Found</h1>
        <p className="text-sm text-slate-600">
          Yeh page maujood nahi hai. Aap homepage ya All Tools par wapas ja sakte hain.
        </p>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
          >
            Go Home
          </button>
          <button
            type="button"
            onClick={() => navigate("/tools")}
            className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold cursor-pointer"
          >
            View All Tools
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPath={normalized} navigate={navigate} />
      <div className="flex-1">{renderPage()}</div>
      <Footer navigate={navigate} />
    </div>
  );
}
