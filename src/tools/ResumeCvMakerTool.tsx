import { useEffect, useState } from "react";
import { Plus, Printer, RotateCcw, Trash2 } from "lucide-react";

interface EducationItem {
  degree: string;
  institute: string;
  year: string;
  grade: string;
}

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  summary: string;
}

interface CvData {
  fullName: string;
  headline: string;
  city: string;
  phone: string;
  email: string;
  linkedin: string;
  summary: string;
  skills: string;
  languages: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  template: "emerald" | "slate";
}

const SAMPLE_CV: CvData = {
  fullName: "Muhammad Usman Tariq",
  headline: "Full-Stack Software Engineer (React & Node.js)",
  city: "Lahore, Pakistan",
  phone: "+92 300 4567890",
  email: "usman.tariq@example.pk",
  linkedin: "linkedin.com/in/usmantariq",
  summary:
    "Detail-oriented Software Engineer with 3+ years of experience building scalable web applications and SaaS dashboards for Pakistani and international clients. Passionate about clean TypeScript architecture and fast user interfaces.",
  skills: "TypeScript, React, Next.js, Node.js, PostgreSQL, Tailwind CSS, REST APIs, Git",
  languages: "English (Fluent), Urdu (Native), Punjabi (Conversational)",
  education: [
    {
      degree: "BS Computer Science (BSCS)",
      institute: "FAST-NUCES, Lahore",
      year: "2019 – 2023",
      grade: "CGPA 3.45 / 4.00",
    },
    {
      degree: "FSc Pre-Engineering",
      institute: "Government College University (GCU), Lahore",
      year: "2017 – 2019",
      grade: "86% (A+)",
    },
  ],
  experience: [
    {
      role: "Frontend Software Engineer",
      company: "Systems Tech Solutions, Lahore",
      duration: "July 2023 – Present",
      summary:
        "Built customer billing dashboards in React and TypeScript, reducing page load times by 35% and mentoring 2 junior interns.",
    },
    {
      role: "Web Development Intern",
      company: "Arfa Software Park Startup",
      duration: "June 2022 – Sept 2022",
      summary:
        "Developed responsive landing pages and integrated payment verification forms for local e-commerce stores.",
    },
  ],
  template: "emerald",
};

const STORAGE_KEY = "paktools_cv_draft_v1";

export function ResumeCvMakerTool() {
  const [cv, setCv] = useState<CvData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CvData;
    } catch {
      // ignore storage errors
    }
    return SAMPLE_CV;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
    } catch {
      // ignore storage errors
    }
  }, [cv]);

  const updateField = <K extends keyof CvData>(key: K, value: CvData[K]) => {
    setCv((prev) => ({ ...prev, [key]: value }));
  };

  const accentText = cv.template === "emerald" ? "text-emerald-800" : "text-slate-900";
  const accentBorder = cv.template === "emerald" ? "border-emerald-700" : "border-slate-800";

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">Template:</span>
          <button
            type="button"
            onClick={() => updateField("template", "emerald")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
              cv.template === "emerald"
                ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            Pakistan Emerald
          </button>
          <button
            type="button"
            onClick={() => updateField("template", "slate")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
              cv.template === "slate"
                ? "border-slate-800 bg-slate-100 text-slate-900"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            Executive Classic
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCv(SAMPLE_CV)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load Sample CV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Download / Print A4 PDF
          </button>
        </div>
      </div>

      {/* Split Editor + Live A4 Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Editor */}
        <div className="no-print lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 mb-3">
              Personal Information
            </h2>
            <div className="space-y-3">
              <input
                type="text"
                value={cv.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                value={cv.headline}
                onChange={(e) => updateField("headline", e.target.value)}
                placeholder="Target Role / Title"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={cv.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="City (e.g. Karachi)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  value={cv.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+92 300 ..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="email"
                  value={cv.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  value={cv.linkedin}
                  onChange={(e) => updateField("linkedin", e.target.value)}
                  placeholder="LinkedIn / Portfolio"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={cv.summary}
                onChange={(e) => updateField("summary", e.target.value)}
                placeholder="Professional Summary (2–3 sentences)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          {/* Experience */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-bold text-slate-900">Work Experience</h3>
              <button
                type="button"
                onClick={() =>
                  updateField("experience", [
                    ...cv.experience,
                    { role: "", company: "", duration: "", summary: "" },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            <div className="space-y-3">
              {cv.experience.map((exp, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => {
                        const next = [...cv.experience];
                        next[idx] = { ...exp, role: e.target.value };
                        updateField("experience", next);
                      }}
                      placeholder="Job Title"
                      className="flex-1 px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                    />
                    <button
                      type="button"
                      aria-label="Remove experience"
                      onClick={() =>
                        updateField(
                          "experience",
                          cv.experience.filter((_, i) => i !== idx)
                        )
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => {
                        const next = [...cv.experience];
                        next[idx] = { ...exp, company: e.target.value };
                        updateField("experience", next);
                      }}
                      placeholder="Company"
                      className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={exp.duration}
                      onChange={(e) => {
                        const next = [...cv.experience];
                        next[idx] = { ...exp, duration: e.target.value };
                        updateField("experience", next);
                      }}
                      placeholder="2024 – Present"
                      className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={exp.summary}
                    onChange={(e) => {
                      const next = [...cv.experience];
                      next[idx] = { ...exp, summary: e.target.value };
                      updateField("experience", next);
                    }}
                    placeholder="Key achievement or responsibilities"
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Education (BS / Inter / Matric)
              </h3>
              <button
                type="button"
                onClick={() =>
                  updateField("education", [
                    ...cv.education,
                    { degree: "", institute: "", year: "", grade: "" },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            <div className="space-y-3">
              {cv.education.map((edu, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => {
                        const next = [...cv.education];
                        next[idx] = { ...edu, degree: e.target.value };
                        updateField("education", next);
                      }}
                      placeholder="Degree (e.g. BSCS)"
                      className="flex-1 px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                    />
                    <button
                      type="button"
                      aria-label="Remove education"
                      onClick={() =>
                        updateField(
                          "education",
                          cv.education.filter((_, i) => i !== idx)
                        )
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={edu.institute}
                    onChange={(e) => {
                      const next = [...cv.education];
                      next[idx] = { ...edu, institute: e.target.value };
                      updateField("education", next);
                    }}
                    placeholder="University / Board"
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) => {
                        const next = [...cv.education];
                        next[idx] = { ...edu, year: e.target.value };
                        updateField("education", next);
                      }}
                      placeholder="2019 – 2023"
                      className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={edu.grade}
                      onChange={(e) => {
                        const next = [...cv.education];
                        next[idx] = { ...edu, grade: e.target.value };
                        updateField("education", next);
                      }}
                      placeholder="CGPA / Grade"
                      className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Languages */}
          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Skills (Comma separated)
              </label>
              <input
                type="text"
                value={cv.skills}
                onChange={(e) => updateField("skills", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Languages
              </label>
              <input
                type="text"
                value={cv.languages}
                onChange={(e) => updateField("languages", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Live Printable A4 CV Preview */}
        <div className="lg:col-span-7">
          <div className="print-only-cv bg-white border border-slate-200 rounded-xl p-8 sm:p-10 shadow-sm text-slate-800 space-y-6">
            <div className={`border-b-2 ${accentBorder} pb-4`}>
              <h2 className={`font-display text-2xl sm:text-3xl font-extrabold ${accentText}`}>
                {cv.fullName || "Your Full Name"}
              </h2>
              <p className="text-sm font-semibold text-slate-700 mt-1">
                {cv.headline || "Target Job Title"}
              </p>
              <p className="text-xs text-slate-600 mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {cv.city && <span>{cv.city}</span>}
                {cv.phone && <span>· {cv.phone}</span>}
                {cv.email && <span>· {cv.email}</span>}
                {cv.linkedin && <span>· {cv.linkedin}</span>}
              </p>
            </div>

            {cv.summary && (
              <section>
                <h3 className={`font-display text-xs font-bold tracking-wider uppercase ${accentText} mb-1.5`}>
                  Professional Summary
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700">{cv.summary}</p>
              </section>
            )}

            {cv.experience.length > 0 && (
              <section>
                <h3 className={`font-display text-xs font-bold tracking-wider uppercase ${accentText} mb-2.5 border-b border-slate-200 pb-1`}>
                  Work Experience
                </h3>
                <div className="space-y-3.5">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900">
                          {exp.role || "Role Title"}
                          {exp.company ? ` — ${exp.company}` : ""}
                        </p>
                        <span className="text-xs font-medium text-slate-500 tabular-nums">
                          {exp.duration}
                        </span>
                      </div>
                      {exp.summary && (
                        <p className="text-xs text-slate-700 leading-relaxed mt-1">{exp.summary}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {cv.education.length > 0 && (
              <section>
                <h3 className={`font-display text-xs font-bold tracking-wider uppercase ${accentText} mb-2.5 border-b border-slate-200 pb-1`}>
                  Education
                </h3>
                <div className="space-y-2.5">
                  {cv.education.map((edu, idx) => (
                    <div key={idx} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{edu.degree || "Degree"}</p>
                        <p className="text-xs text-slate-600">{edu.institute}</p>
                      </div>
                      <div className="text-right text-xs text-slate-600 tabular-nums">
                        <p className="font-medium">{edu.year}</p>
                        {edu.grade && <p className="text-slate-500">{edu.grade}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {cv.skills && (
                <section>
                  <h3 className={`font-display text-xs font-bold tracking-wider uppercase ${accentText} mb-1.5 border-b border-slate-200 pb-1`}>
                    Skills
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{cv.skills}</p>
                </section>
              )}
              {cv.languages && (
                <section>
                  <h3 className={`font-display text-xs font-bold tracking-wider uppercase ${accentText} mb-1.5 border-b border-slate-200 pb-1`}>
                    Languages
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{cv.languages}</p>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
