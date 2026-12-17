import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";

export function PrivacyPolicyPage() {
  return (
    <div className="pb-12">
      <SeoHead
        title="Privacy Policy | PakTools.pk"
        description="Read the Privacy Policy of PakTools.pk. Learn how our client-side tools protect your files, images, PDFs, and CV data, plus AdSense cookie disclosures."
        path="/privacy-policy"
      />

      <AdSenseSlot variant="top-banner" slotId="privacy-top" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6 text-slate-700">
          <div className="border-b border-slate-200 pb-4">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 mt-1">Last Updated: December 2026 · PakTools.pk</p>
          </div>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              1. Client-Side File &amp; Document Privacy
            </h2>
            <p className="text-sm leading-relaxed">
              Your privacy matters. Tools such as our Image Resizer, PDF to JPG Converter, Word Counter, Age Calculator, BMI Calculator, QR Code Generator, and Password Generator run directly inside your web browser. Your uploaded photos, PDF documents, and generated passwords are not stored on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              2. Resume / CV Maker Local Storage
            </h2>
            <p className="text-sm leading-relaxed">
              Our Resume / CV Maker saves your draft automatically in your own browser&apos;s local storage so you do not lose progress if you refresh the page. You can clear or overwrite this data at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              3. Server-Assisted Tools (Translator &amp; Currency Rates)
            </h2>
            <p className="text-sm leading-relaxed">
              When you use the Urdu to English Translator, the text you submit is processed transiently to return your translation and is not retained for user profiling. Currency exchange rates are fetched from live market feeds.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              4. Google AdSense &amp; Cookies
            </h2>
            <p className="text-sm leading-relaxed">
              PakTools.pk reserves advertising placements for Google AdSense to keep all 12 tools completely free for Pakistani users. Third-party vendors, including Google, may use cookies to serve ads based on prior visits. You may manage personalized ad preferences through Google&apos;s Ad Settings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">5. Contact</h2>
            <p className="text-sm leading-relaxed">
              If you have any questions about this Privacy Policy, please reach out to us at{" "}
              <span className="font-semibold text-emerald-800">support@paktools.pk</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
