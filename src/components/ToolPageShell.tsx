import type { ReactNode } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { TOOLS, type ToolItem } from "../data/tools";
import { SeoHead } from "./SeoHead";
import { AdSenseSlot } from "./AdSenseSlot";
import { ToolIcon } from "./ToolIcon";

interface ToolPageShellProps {
  tool: ToolItem;
  navigate: (to: string) => void;
  children: ReactNode;
  fullWidthWorkspace?: boolean;
}

export function ToolPageShell({
  tool,
  navigate,
  children,
  fullWidthWorkspace = false,
}: ToolPageShellProps) {
  const relatedTools = TOOLS.filter((t) => t.id !== tool.id && t.category === tool.category).slice(0, 4);
  const fallbackRelated =
    relatedTools.length < 4
      ? [
          ...relatedTools,
          ...TOOLS.filter((t) => t.id !== tool.id && t.category !== tool.category).slice(
            0,
            4 - relatedTools.length
          ),
        ]
      : relatedTools;

  return (
    <div className="pb-12">
      <SeoHead title={tool.seoTitle} description={tool.seoDescription} path={tool.path} />

      <AdSenseSlot variant="top-banner" slotId={`tool-${tool.slug}-top`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="no-print flex items-center gap-2 text-xs text-slate-500 mb-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="hover:text-emerald-700 transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              navigate("/tools");
            }}
            className="hover:text-emerald-700 transition-colors"
          >
            All Tools
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800 font-medium truncate">{tool.title}</span>
        </nav>

        {/* Tool Header */}
        <div className="no-print mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <ToolIcon toolId={tool.id} className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {tool.title}
              </h1>
              <p className="text-sm text-emerald-800 font-medium mt-0.5">{tool.urduSubtitle}</p>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">{tool.shortDesc}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/tools")}
            className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-800 border border-slate-200 bg-white px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Tools
          </button>
        </div>

        {/* Workspace + Sidebar */}
        {fullWidthWorkspace ? (
          <div className="space-y-8">
            <div>{children}</div>
            <div className="no-print grid grid-cols-1 lg:grid-cols-3 gap-6">
              <AdSenseSlot variant="sidebar" slotId={`tool-${tool.slug}-side`} />
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="font-display text-base font-bold text-slate-900 mb-3">
                  Related Free Tools on PakTools.pk
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fallbackRelated.map((rel) => (
                    <a
                      key={rel.id}
                      href={rel.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(rel.path);
                      }}
                      className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <ToolIcon toolId={rel.id} className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{rel.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{rel.urduSubtitle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <main className="lg:col-span-8">{children}</main>

            <div className="no-print lg:col-span-4 space-y-6 lg:sticky lg:top-20">
              <AdSenseSlot variant="sidebar" slotId={`tool-${tool.slug}-side`} />

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <h2 className="font-display text-sm font-bold text-slate-900 mb-3">
                  More Free Tools
                </h2>
                <div className="space-y-2.5">
                  {fallbackRelated.map((rel) => (
                    <a
                      key={rel.id}
                      href={rel.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(rel.path);
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/40 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <ToolIcon toolId={rel.id} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">{rel.title}</p>
                        <p className="text-xs text-slate-500 truncate">{rel.urduSubtitle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
