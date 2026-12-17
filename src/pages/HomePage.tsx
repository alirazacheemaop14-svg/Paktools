import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Search, ShieldCheck, Zap } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "../data/tools";
import { BLOG_POSTS } from "../data/blog";
import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";
import { ToolIcon } from "../components/ToolIcon";

interface HomePageProps {
  navigate: (to: string) => void;
}

export function HomePage({ navigate }: HomePageProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ToolCategory>("All");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat = category === "All" || tool.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.urduSubtitle.toLowerCase().includes(q) ||
        tool.shortDesc.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.includes(q))
      );
    });
  }, [query, category]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredTools.length === 1) {
      navigate(filteredTools[0].path);
    } else if (filteredTools.length > 0 && query.trim()) {
      const el = document.getElementById("tools-grid");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <SeoHead
        title="PakTools.pk – Pakistan ke Best Free Online Tools"
        description="Use 12 free online tools built for Pakistan: CV Maker, PKR to USD Converter, Urdu Translator, Image Resizer, PDF to JPG, QR Generator & more."
        path="/"
      />

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-emerald-700 tracking-wide">
              Free Everyday Utilities · Made for Pakistan
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance">
              Pakistan ke Best Free Tools
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Students, job seekers, aur freelancers ke liye 12 fast aur bilkul free online tools. Apni PDF CV banayein, Urdu translate karein, PKR rate check karein, ya documents resize karein—bina kisi sign-up ke.
            </p>

            {/* Hero Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-xl mx-auto pt-2"
              role="search"
              aria-label="Search PakTools"
            >
              <div className="flex items-center bg-white border border-slate-300 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/20 rounded-xl p-1.5 shadow-sm transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (category !== "All") setCategory("All");
                  }}
                  placeholder="Tool search karein (e.g. CV, PKR, Urdu, PDF, Age)..."
                  className="flex-1 px-3 py-2 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
                <button
                  type="submit"
                  className="px-4 sm:px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Search Tools
                </button>
              </div>
            </form>

            {/* Trust points without pills */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                100% Free Forever
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Privacy-First Browser Processing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-emerald-700" />
                Mobile Friendly &amp; Fast
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Google AdSense Space */}
      <AdSenseSlot variant="top-banner" slotId="home-top" />

      {/* 12 Free Tools Grid */}
      <section id="tools-grid" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              All 12 Free Online Tools
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Kisi bhi tool par click karein aur turant istemal shuru karein.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === cat
                    ? "bg-white text-emerald-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-slate-900">
              No tools matched "{query}"
            </p>
            <p className="text-sm text-slate-600">
              Try searching for CV, Age, BMI, PKR, Urdu, Image, PDF, or QR.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white cursor-pointer"
            >
              Show All 12 Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <a
                key={tool.id}
                href={tool.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(tool.path);
                }}
                className="group bg-white border border-slate-200 hover:border-emerald-400 rounded-xl p-5 flex flex-col justify-between transition-all duration-150 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-150">
                      <ToolIcon toolId={tool.id} className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">{tool.category}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs font-medium text-emerald-800 mt-1">{tool.urduSubtitle}</p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{tool.shortDesc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                  <span>Open Tool</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Latest Career & CV Blog Guides + Sidebar AdSense */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Pakistan Jobs &amp; CV Guides
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Practical articles on CV writing, freelancing, PPSC/FPSC prep, and remote jobs.
                </p>
              </div>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/blog");
                }}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0"
              >
                View All Articles →
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {BLOG_POSTS.slice(0, 4).map((post) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/blog/${post.slug}`);
                  }}
                  className="group bg-white border border-slate-200 hover:border-emerald-300 rounded-xl overflow-hidden flex flex-col transition-colors"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-slate-500 mb-1.5">
                        {post.category} · {post.readTime}
                      </p>
                      <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-emerald-800 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{post.excerpt}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <AdSenseSlot variant="sidebar" slotId="home-sidebar" />

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Why Pakistani Users Trust PakTools.pk
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>
                  <strong className="text-slate-800">Local Context:</strong> PPSC/FPSC age checks, Feet/Inches BMI, Passport size presets, aur Urdu support.
                </li>
                <li>
                  <strong className="text-slate-800">Zero Hidden Fees:</strong> Koi subscription ya watermark nahi—har tool muft hai.
                </li>
                <li>
                  <strong className="text-slate-800">Fast on Mobile Data:</strong> Halka aur tez interface jo 3G/4G par bhi foran load hota hai.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
