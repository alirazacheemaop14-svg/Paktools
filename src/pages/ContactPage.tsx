import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { AdSenseSlot } from "../components/AdSenseSlot";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Tool Suggestion");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const json = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Could not send message.");
      }
      setSubmittedRef(json.referenceId || "PK-RECEIVED");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit form");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-12">
      <SeoHead
        title="Contact Us – Support & Tool Suggestions | PakTools.pk"
        description="Have a tool suggestion, bug report, or business inquiry for PakTools.pk? Reach our team in Pakistan via our contact form or email."
        path="/contact"
      />

      <AdSenseSlot variant="top-banner" slotId="contact-top" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-5">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Contact PakTools.pk
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Agar aapko kisi tool mein masla aa raha ho ya aap chahte hain ke hum Pakistan ke liye koi naya free tool add karein, to humein zaroor message karein.
            </p>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Support Email</p>
                  <p className="text-slate-600">support@paktools.pk</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Location</p>
                  <p className="text-slate-600">Lahore &amp; Islamabad, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {submittedRef ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h2 className="font-display text-xl font-bold text-emerald-950">
                  Shukriya! Message Received
                </h2>
                <p className="text-sm text-emerald-900">
                  Your inquiry has been logged under reference{" "}
                  <strong className="font-mono">{submittedRef}</strong>. Our team will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef("")}
                  className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900">Send Us a Message</h2>

                {error && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ali Raza"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                    Topic
                  </label>
                  <select
                    id="c-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="Tool Suggestion">Suggest a New Free Tool</option>
                    <option value="Bug Report">Report an Issue</option>
                    <option value="Advertising">Advertising &amp; Partnerships</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Apna paigham yahan likhein..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
