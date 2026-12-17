export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  urduSubtitle: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-write-ats-friendly-cv-pakistan",
    title: "How to Write a Winning CV in Pakistan (2026 Guide)",
    urduSubtitle: "Pakistani companies aur ATS systems ke liye behtareen CV banane ka tarika",
    category: "CV & Resume Guide",
    publishedDate: "December 10, 2026",
    readTime: "6 min read",
    author: "Hamza Tariq",
    image: "/src/assets/images/blog_cv_pakistan_1797508651254.jpg",
    seoTitle: "How to Write a Winning CV in Pakistan (2026) | PakTools.pk Blog",
    seoDescription: "Learn how to format an ATS-friendly CV for jobs in Karachi, Lahore, and Islamabad. Discover what HR managers expect and common mistakes to avoid.",
    excerpt:
      "Most fresh graduates and experienced professionals in Pakistan miss interview calls because of cluttered CV templates. Here is the exact format recruiters prefer in 2026.",
    sections: [
      {
        heading: "1. Keep It Clean, Single-Column, and ATS-Readable",
        paragraphs: [
          "Major employers in Karachi, Lahore, and Islamabad—especially software houses, banks, and telecom companies—now filter CVs through Applicant Tracking Systems (ATS) before a human HR officer ever opens them.",
          "Heavy graphics, multi-column skill bars, and decorative icons often scramble your text inside ATS software. Stick to clean headings, crisp fonts, and standard section labels like Summary, Experience, Education, and Skills."
        ],
        bullets: [
          "Keep your CV to 1 page if you have under 5 years of experience, or 2 pages maximum for senior roles.",
          "Export as a clean PDF so your layout never shifts on an HR manager's laptop.",
          "Use our free PakTools.pk Resume / CV Maker to generate an instant A4 PDF layout."
        ]
      },
      {
        heading: "2. What Pakistani Employers Actually Look For",
        paragraphs: [
          "Start with a 2–3 line Professional Summary tailored to the exact job title. Mention your degree (BSCS, BBA, B.E., or ACCA), your core tools, and one measurable result.",
          "In your Experience or University Projects section, write action-first bullets instead of generic duties. For example: 'Built an inventory dashboard in React that reduced weekly reporting time by 4 hours.'"
        ]
      },
      {
        heading: "3. Personal Details: What to Include and What to Skip",
        paragraphs: [
          "Old-fashioned Pakistani biodata forms used to list father's name, CNIC number, religion, and marital status. For modern private-sector and international remote jobs, you should leave those out for your own privacy.",
          "Only include your Full Name, City (e.g., Lahore, Pakistan), Active Phone Number, Professional Email, and LinkedIn or GitHub link."
        ]
      }
    ]
  },
  {
    slug: "top-freelancing-skills-pakistan-earn-usd",
    title: "Top 7 High-Income Freelancing Skills in Pakistan to Earn in USD",
    urduSubtitle: "Ghar baithe dollar mein kamane ke liye sab se demand wali skills",
    category: "Freelancing & Career",
    publishedDate: "December 6, 2026",
    readTime: "5 min read",
    author: "Ayesha Siddiqui",
    image: "/src/assets/images/blog_freelancing_pakistan_1797508649298.jpg",
    seoTitle: "Top 7 Freelancing Skills in Pakistan to Earn USD | PakTools.pk Blog",
    seoDescription: "Explore the highest-paying freelancing skills in Pakistan for 2026, from Full-Stack Web Dev to AI Automation and Video Editing, plus USD to PKR tips.",
    excerpt:
      "Pakistan is among the top freelancing nations globally. Choosing the right skill and communicating clearly in English can transform your monthly income in PKR.",
    sections: [
      {
        heading: "Why Skill Depth Beats Generalist Gigs",
        paragraphs: [
          "Clients on Upwork, Fiverr, and direct LinkedIn contracts are moving away from $5 micro-tasks. Instead, they pay $25–$75/hour to specialists who solve specific business problems reliably.",
          "Whether you are studying in Peshawar, Faisalabad, Multan, or Rawalpindi, focusing 4–6 months on one core skill with 3 strong portfolio samples is enough to land your first international client."
        ],
        bullets: [
          "Full-Stack Web & SaaS Development (Next.js, React, Node.js, TypeScript)",
          "AI Workflow Automation & Custom Chatbots for Small Businesses",
          "Short-Form Video Editing & YouTube Retention Packaging",
          "UI/UX Product Design in Figma for Mobile & Web Apps",
          "Performance Marketing (Meta Ads, Google Ads, & Technical SEO)",
          "E-Commerce Store Management (Shopify & Amazon Brand Scaling)",
          "B2B Financial Bookkeeping (QuickBooks & Xero)"
        ]
      },
      {
        heading: "Writing Client Proposals Without Grammar Stress",
        paragraphs: [
          "Many talented Pakistani freelancers lose projects simply because their proposal sounds stiff or unclear. Before sending a proposal, draft your thought clearly and use the PakTools.pk Urdu to English Translator and Word Counter to refine your message to 120–180 concise words."
        ]
      }
    ]
  },
  {
    slug: "ppsc-fpsc-css-govt-jobs-preparation-guide",
    title: "PPSC, FPSC & Govt Jobs in Pakistan: Age Limits, Docs & Prep Tips",
    urduSubtitle: "Sarkari naukri apply karne se pehle umar, photos aur documents ki tayari",
    category: "Govt Jobs & Exams",
    publishedDate: "November 28, 2026",
    readTime: "7 min read",
    author: "Bilal Mahmood",
    image: "/src/assets/images/blog_govt_jobs_prep_1797508650882.jpg",
    seoTitle: "PPSC, FPSC & Govt Jobs Preparation & Document Guide | PakTools.pk",
    seoDescription: "Complete checklist for PPSC, FPSC, CSS, and NTS applications in Pakistan: exact age calculation, photo resizing rules, and smart MCQs prep.",
    excerpt:
      "Thousands of PPSC, FPSC, and NTS forms get rejected every year due to minor mistakes in age calculation or oversized photo uploads. Avoid every pitfall with this checklist.",
    sections: [
      {
        heading: "1. Verify Your Exact Age Against the Closing Date",
        paragraphs: [
          "Government job advertisements calculate age eligibility strictly up to the closing date of the advertisement—not the day you submit the form. Even being 2 days over the limit without an approved relaxation can disqualify an application.",
          "Use our Age Calculator and select the job's closing date as your target date so you know your exact years, months, and days before paying the challan fee."
        ]
      },
      {
        heading: "2. Fix Photo Dimensions & File Size Before Uploading",
        paragraphs: [
          "Online portals like PPSC, FPSC, and HEC frequently require passport-style photos under a strict pixel dimension or file size (often 20 KB to 100 KB in JPG format).",
          "Instead of visiting a photo studio repeatedly, crop a clean blue- or white-background photo and run it through the PakTools.pk Image Resizer using our Passport Photo (413x531px) preset."
        ],
        bullets: [
          "Keep scanned CNIC, Domicile, and Degrees ready in both JPG and PDF formats.",
          "Double-check your name spelling against Matric/Sanad certificates.",
          "Start 1-paper MCQ practice early covering Pakistan Affairs, Everyday Science, Current Affairs, and English."
        ]
      }
    ]
  },
  {
    slug: "common-interview-questions-pakistani-companies",
    title: "10 Common Job Interview Questions in Pakistan & Smart Answers",
    urduSubtitle: "Interview mein pooche jane wale ahem sawal aur unke confident jawab",
    category: "Interview Prep",
    publishedDate: "November 19, 2026",
    readTime: "6 min read",
    author: "Sanaullah Khan",
    image: "/src/assets/images/blog_interview_tips_1797508652155.jpg",
    seoTitle: "Top 10 Job Interview Questions in Pakistan & Answers | PakTools.pk",
    seoDescription: "Prepare for job interviews at Pakistani software houses, banks, and corporations. Practical answers to salary expectations, strengths, and career goals.",
    excerpt:
      "From 'Tell me about yourself' to 'What is your expected salary in PKR?', learn how to answer HR and technical panelists clearly and naturally.",
    sections: [
      {
        heading: "1. 'Tell Me About Yourself' (Keep It 60 Seconds)",
        paragraphs: [
          "Do not repeat your entire life story or school grades. Use the Present-Past-Future formula: state what you currently do or just graduated in, mention 1–2 relevant projects or internships, and explain why this company excites you."
        ]
      },
      {
        heading: "2. Handling 'What Is Your Expected Salary?' in PKR",
        paragraphs: [
          "Before entering any interview, research standard market brackets in your city (Lahore, Karachi, Islamabad, or remote). Give a realistic range based on your skills and market value rather than saying 'Whatever you offer'.",
          "If the role is for an international company paying in USD, check live conversion values with our PKR to USD Converter so you negotiate fairly."
        ],
        bullets: [
          "Why should we hire you? -> Focus on reliability, fast learning, and a specific skill match.",
          "What is your biggest weakness? -> Share a real habit you actively fixed (e.g., over-checking details, now using checklists).",
          "Where do you see yourself in 3 years? -> Show steady growth inside their team rather than vague promises."
        ]
      }
    ]
  },
  {
    slug: "remote-jobs-for-pakistani-graduates-usd",
    title: "How Pakistani Graduates Can Land Remote Dollar Jobs in 2026",
    urduSubtitle: "Fresh graduates ke liye remote international jobs hasil karne ka roadmap",
    category: "Remote Careers",
    publishedDate: "November 11, 2026",
    readTime: "6 min read",
    author: "Hamza Tariq",
    image: "/src/assets/images/blog_remote_jobs_usd_1797508652421.jpg",
    seoTitle: "How Pakistani Graduates Land Remote Dollar Jobs | PakTools.pk Blog",
    seoDescription: "A step-by-step roadmap for Pakistani university graduates to find remote full-time jobs in Europe, Gulf, and US companies paying in USD or AED.",
    excerpt:
      "You no longer need to move abroad to earn an international salary. Here is how Pakistani graduates build proof of work, optimize LinkedIn, and clear remote interviews.",
    sections: [
      {
        heading: "1. Build Public Proof of Work Instead of Waiting for Experience",
        paragraphs: [
          "Remote startups in Dubai, London, and the US rarely care about your university CGPA alone. They want to see live work: a deployed web app on GitHub, a clean Figma case study, or measurable marketing numbers.",
          "Pick one real Pakistani problem—like an expense tracker in PKR or a university timetable tool—build it cleanly, and share a short demo post on LinkedIn."
        ]
      },
      {
        heading: "2. Prepare Your Documents & Digital Hygiene",
        paragraphs: [
          "Global remote teams value crisp written English, reliable internet backup, and good security habits. Always use strong unique passwords for every work portal using our Password Generator, keep an updated international-style PDF CV ready, and practice speaking your project summary out loud using Text to Speech."
        ],
        bullets: [
          "Optimize your LinkedIn headline with your exact role + top 3 skills.",
          "Apply directly on company career pages, Wellfound, RemoteOK, and Remotive.",
          "Highlight timezone flexibility—Pakistan (PKT UTC+5) overlaps easily with UAE, UK, and European mornings."
        ]
      }
    ]
  }
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
