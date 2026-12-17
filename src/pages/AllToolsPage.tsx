import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "../data/tools";
import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";
import { ToolIcon } from "../components/ToolIcon";

interface AllToolsPageProps {
  navigate: (to: string) => void;
}

export function AllToolsPage({ navigate }: AllToolsPageProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ToolCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const catOk = category === "All" || tool.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.urduSubtitle.toLowerCase().includes(q) ||
        tool.shortDesc.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.includes(q))
      );
    });
  }, [query, category]);

  return (
    <div className="pb-12">
      <SeoHead
        title="All 12 Free Online Tools in Pakistan | PakTools.pk"
        description="Browse all 12 free online utilities on PakTools.pk: CV Maker, PKR to USD Converter, Urdu Translator, Image Resizer, PDF to JPG, Age & BMI Calculators."
        path="/tools"
      />

      <AdSenseSlot variant="top-banner" slotId="all-tools-top" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
            All Free Tools ({TOOLS.length})
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Har zaroorat ke liye ek alag, mukammal aur fast working tool.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-5">
            {/* Search & Filter */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center border border-slate-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-emerald-600">
                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter tools by name or Urdu keyword..."
                  className="w-full text-sm text-slate-900 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
                {TOOL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                      category === cat ? "bg-white text-emerald-900 shadow-sm" : "text-slate-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((tool) => (
                <a
                  key={tool.id}
                  href={tool.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(tool.path);
                  }}
                  className="group bg-white border border-slate-200 hover:border-emerald-400 rounded-xl p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                        <ToolIcon toolId={tool.id} className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-slate-500">{tool.category}</span>
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 group-hover:text-emerald-800">
                      {tool.title}
                    </h2>
                    <p className="text-xs font-medium text-emerald-800 mt-0.5">{tool.urduSubtitle}</p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{tool.shortDesc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                    <span>Use Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <AdSenseSlot variant="sidebar" slotId="all-tools-side" />
          </div>
        </div>
      </div>
    </div>
  );
}
