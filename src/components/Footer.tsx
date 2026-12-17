import { TOOLS } from "../data/tools";

interface FooterProps {
  navigate: (to: string) => void;
}

export function Footer({ navigate }: FooterProps) {
  const popularTools = TOOLS.slice(0, 6);
  const moreTools = TOOLS.slice(6, 12);

  return (
    <footer className="no-print bg-white border-t border-slate-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              className="font-display text-lg font-extrabold tracking-tight text-emerald-900 inline-flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                className="w-6 h-6 rounded-md bg-emerald-700 text-white inline-flex items-center justify-center text-xs font-bold"
              >
                P
              </span>
              <span>
                PakTools<span className="text-emerald-600">.pk</span>
              </span>
            </a>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pakistan ke students, job seekers, aur freelancers ke liye 100% free aur fast online tools. No sign-up required.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Popular Tools</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {popularTools.map((tool) => (
                <li key={tool.id}>
                  <a
                    href={tool.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(tool.path);
                    }}
                    className="hover:text-emerald-700 transition-colors"
                  >
                    {tool.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">More Utilities</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {moreTools.map((tool) => (
                <li key={tool.id}>
                  <a
                    href={tool.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(tool.path);
                    }}
                    className="hover:text-emerald-700 transition-colors"
                  >
                    {tool.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Company &amp; Guides</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="/tools"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/tools");
                  }}
                  className="hover:text-emerald-700 transition-colors"
                >
                  All 12 Free Tools
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/blog");
                  }}
                  className="hover:text-emerald-700 transition-colors"
                >
                  Jobs &amp; CV Blog
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/about");
                  }}
                  className="hover:text-emerald-700 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/contact");
                  }}
                  className="hover:text-emerald-700 transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/privacy-policy");
                  }}
                  className="hover:text-emerald-700 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p className="font-medium text-slate-700">Made in Pakistan - PakTools.pk</p>
          <p>© {new Date().getFullYear()} PakTools.pk. All tools are free for personal and career use.</p>
        </div>
      </div>
    </footer>
  );
}
