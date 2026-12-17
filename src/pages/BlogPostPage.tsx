import { ArrowLeft, ChevronRight } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "../data/blog";
import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";

interface BlogPostPageProps {
  post: BlogPost;
  navigate: (to: string) => void;
}

export function BlogPostPage({ post, navigate }: BlogPostPageProps) {
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="pb-12">
      <SeoHead title={post.seoTitle} description={post.seoDescription} path={`/blog/${post.slug}`} />

      <AdSenseSlot variant="top-banner" slotId={`blog-${post.slug}-top`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="hover:text-emerald-700"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigate("/blog");
            }}
            className="hover:text-emerald-700"
          >
            Blog
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800 font-medium truncate">{post.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-semibold text-emerald-800">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>By {post.author}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
                  {post.title}
                </h1>
                <p className="text-sm font-medium text-emerald-800 mt-1.5">{post.urduSubtitle}</p>
              </div>

              <p className="text-base text-slate-700 leading-relaxed font-medium border-b border-slate-200 pb-5">
                {post.excerpt}
              </p>

              <div className="space-y-6">
                {post.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-3">
                    <h2 className="font-display text-xl font-bold text-slate-900">{sec.heading}</h2>
                    {sec.paragraphs.map((p, i) => (
                      <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.bullets && (
                      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                        {sec.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/blog")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-800 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to All Articles
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/tools/resume-cv-maker")}
                  className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
                >
                  Build Your CV Free
                </button>
              </div>
            </div>
          </article>

          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            <AdSenseSlot variant="sidebar" slotId={`blog-${post.slug}-side`} />

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">More Career Articles</h3>
              <div className="space-y-3">
                {otherPosts.map((other) => (
                  <a
                    key={other.slug}
                    href={`/blog/${other.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blog/${other.slug}`);
                    }}
                    className="block p-3 rounded-lg border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/40 transition-colors"
                  >
                    <p className="text-xs text-slate-500">{other.category}</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                      {other.title}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
