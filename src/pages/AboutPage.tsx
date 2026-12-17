import { CheckCircle2 } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";

interface AboutPageProps {
  navigate: (to: string) => void;
}

export function AboutPage({ navigate }: AboutPageProps) {
  return (
    <div className="pb-12">
      <SeoHead
        title="About Us – Built for Pakistan | PakTools.pk"
        description="Learn about PakTools.pk, our mission to provide 100% free, fast, and privacy-respecting online utilities for Pakistani students, job seekers, and freelancers."
        path="/about"
      />

      <AdSenseSlot variant="top-banner" slotId="about-top" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-5">
          <p className="text-xs font-semibold text-emerald-700 tracking-wide">About PakTools.pk</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Digital Tools Built Specially for Pakistan
          </h1>
          <p className="text-base text-slate-700 leading-relaxed">
            PakTools.pk was created with a simple goal: har Pakistani student, freelancer, aur job seeker ko rozmarra ke digital kaam karne ke liye ek saaf, tez, aur 100% free platform dena—bina spam popups ya paid subscriptions ke.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            Whether you are preparing a PPSC or FPSC application (checking exact age limits or resizing a passport photo), writing an Upwork proposal in English, converting PKR to USD, or building an A4 PDF CV for a job in Karachi, Lahore, or Islamabad, PakTools.pk keeps everything in one trusted place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
            {[
              {
                title: "Privacy-First Processing",
                desc: "Image Resizer, PDF to JPG, Word Counter, and CV Maker process your files right inside your browser.",
              },
              {
                title: "Pakistani Context Built In",
                desc: "Supports Feet/Inches BMI, South Asian health cutoffs, PPSC/FPSC age checks, and Urdu + Roman Urdu translation.",
              },
              {
                title: "Fast on Any Connection",
                desc: "Clean, lightweight interface designed to load quickly on mobile data across all provinces.",
              },
              {
                title: "No Account Needed",
                desc: "Open any tool and start working immediately without creating passwords or sharing personal data.",
              },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  {item.title}
                </p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate("/tools")}
              className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer"
            >
              Explore All 12 Tools
            </button>
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
            >
              Suggest a New Tool
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
