import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "../data/blog";
import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";

interface BlogPageProps {
  navigate: (to: string) => void;
}

export function BlogPage({ navigate }: BlogPageProps) {
  return (
    <div className="pb-12">
      <SeoHead
        title="Pakistan Jobs, CV & Career Blog | PakTools.pk"
        description="Read practical guides on writing ATS-friendly CVs in Pakistan, freelancing skills for USD income, PPSC/FPSC govt job prep, and interview tips."
        path="/blog"
      />

      <AdSenseSlot variant="top-banner" slotId="blog-list-top" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
        <div className="mb-8 border-b border-slate-200 pb-5">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
            Pakistan Jobs &amp; CV Career Blog
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
            Naukri, CV writing, freelancing, aur sarkari imtehanon (PPSC/FPSC) ke liye mufeed aur practical articles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-emerald-300 transition-colors"
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/blog/${post.slug}`);
                  }}
                  className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-slate-100 overflow-hidden block"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </a>
                <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-semibold text-emerald-800">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/blog/${post.slug}`);
                        }}
                        className="hover:text-emerald-800 transition-colors"
                      >
                        {post.title}
                      </a>
                    </h2>
                    <p className="text-xs font-medium text-emerald-800 mt-1">{post.urduSubtitle}</p>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">By {post.author}</span>
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/blog/${post.slug}`);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            <AdSenseSlot variant="sidebar" slotId="blog-list-side" />

            <div className="bg-emerald-900 text-white rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold">Need a Job-Ready CV Today?</h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                PakTools.pk CV Maker se sirf 5 minutes mein apni clean A4 PDF resume tayar karein.
              </p>
              <button
                type="button"
                onClick={() => navigate("/tools/resume-cv-maker")}
                className="w-full py-2.5 px-4 rounded-lg bg-white text-emerald-950 font-semibold text-xs hover:bg-emerald-50 cursor-pointer"
              >
                Open Free CV Maker
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
