import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  BookOpenCheck,
  Bot,
  Braces,
  Bug,
  ChartColumn,
  ChartNoAxesCombined,
  Clock,
  CodeXml,
  Compass,
  Component,
  FileCheck2,
  FileSearch,
  FileText,
  Gauge,
  GitBranch,
  Globe,
  GraduationCap,
  KeyRound,
  Link2,
  Megaphone,
  MessageSquareText,
  PanelsTopLeft,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export const SITE_URL = "https://my-portfolio-xi-seven-49.vercel.app";
export const CASE_STUDY_PATH = "/projects/the-dentx-studio";
export const DENTX_URL = "https://thedentxstudio.com/";
export const DENTX_LABEL = "thedentxstudio.com";

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Shayan Ali Khan",
  initials: "SA",
  title: "SEO, GEO, AEO & Web Development Specialist",
  email: "shayanalikhan324@gmail.com",
  whatsappDisplay: "0343-4562906",
  whatsappUrl: "https://wa.me/923434562906",
  blogName: "Learn SEO Today",
  blogDisplay: "seowithshayan.blogspot.com",
  blogUrl: "https://seowithshayan.blogspot.com/",
  linkedinUrl: "",
  photoJpg: "/images/shayan-ali-khan.jpg",
  photoWebp: "/images/shayan-ali-khan.webp",
  photoWidth: 577,
  photoHeight: 606,
  ogImage: "/images/og-image.png",
  languages: "English · Urdu · Pashto",
} as const;

export const homeMeta = {
  title: "Shayan Ali Khan | SEO, GEO, AEO & Web Development Specialist",
  description:
    "Shayan Ali Khan helps small businesses grow through SEO, AEO, GEO and SEO-ready web development. Explore services, projects, process and credentials.",
};

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavLink = { id: string; label: string };

/** Primary header navigation (kept compact so it fits on one line). */
export const navLinks: NavLink[] = [
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "results", label: "Results" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
  { id: "tools", label: "Tools" },
  { id: "contact", label: "Contact" },
];

/** Full homepage index for the footer. */
export const footerLinks: NavLink[] = [
  { id: "services", label: "Services" },
  { id: "why-me", label: "Why Work With Me" },
  { id: "projects", label: "Featured Projects" },
  { id: "results", label: "Case Studies & Results" },
  { id: "process", label: "My Process" },
  { id: "about", label: "About Me" },
  { id: "tools", label: "Tools & Technologies" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

/** Every homepage section id in scroll order, used for active-link tracking. */
export const sectionIds: string[] = [
  "home",
  "services",
  "why-me",
  "projects",
  "results",
  "process",
  "about",
  "tools",
  "testimonials",
  "contact",
];

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

export const hero = {
  badge: "Open to opportunities",
  name: "Shayan Ali Khan",
  role: "SEO, GEO, AEO & Web Development Specialist",
  headlineTop: "Helping businesses grow",
  headlineBottom: "through search and AI.",
  intro:
    "I'm Shayan Ali Khan — an SEO, AEO, GEO and web development specialist. I help small businesses get found on Google, show up in AI-generated answers, and build fast, SEO-ready websites that support real business goals.",
  highlights: [
    { value: "The Dentx Studio", label: "SEO Project Lead · In Progress" },
    { value: "7 published guides", label: "Learn SEO Today blog" },
    { value: "BSCS · 5th Semester", label: "Virtual University of Pakistan" },
  ],
};

/* ------------------------------------------------------------------ */
/* 2. Services                                                         */
/* ------------------------------------------------------------------ */

export type Service = {
  number: string;
  tag: string;
  title: string;
  outcome: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
};

export const services = {
  eyebrow: "Services",
  heading: "How I can help your business grow",
  lead:
    "Four focused services that make your business easier to find, understand and choose — in search results and in AI-generated answers.",
  items: [
    {
      number: "01",
      tag: "SEO",
      title: "Search Engine Optimization",
      outcome: "Be found by customers already searching for what you offer.",
      description:
        "I research the searches your customers actually use, then improve your pages, content and site structure so search engines can understand and rank them with confidence.",
      deliverables: ["Keyword research", "On-page & content SEO", "Technical SEO"],
      icon: Search,
    },
    {
      number: "02",
      tag: "AEO",
      title: "Answer Engine Optimization",
      outcome: "Show up where customers are looking for answers.",
      description:
        "I structure your pages around real customer questions — with clear answers, clean formatting and structured data — so search engines can feature you in snippets, People Also Ask and voice results.",
      deliverables: ["Question-led content", "Structured data", "Snippet-ready formatting"],
      icon: MessageSquareText,
    },
    {
      number: "03",
      tag: "GEO",
      title: "Generative Engine Optimization",
      outcome: "Become visible in AI-generated answers.",
      description:
        "I help AI tools like ChatGPT, Gemini, Perplexity and Google AI Overviews understand who you are and what you offer — through clear entity details, AI-readable structure and citable content.",
      deliverables: ["Entity & brand clarity", "AI-readable site content", "Citable, well-structured pages"],
      icon: Bot,
    },
    {
      number: "04",
      tag: "Web",
      title: "SEO-Ready Web Development",
      outcome: "Launch a fast, modern website built to be found.",
      description:
        "I build clean, responsive websites with technical SEO baked in from the start — sensible page structure, fast-loading layouts and a mobile-first experience.",
      deliverables: ["Responsive front-end builds", "Clean, crawlable structure", "Performance-conscious pages"],
      icon: CodeXml,
    },
  ] as Service[],
};

/* ------------------------------------------------------------------ */
/* 3. Why Work With Me                                                 */
/* ------------------------------------------------------------------ */

export type Reason = { title: string; description: string; icon: LucideIcon };

export const whyWorkWithMe = {
  eyebrow: "Why Work With Me",
  heading: "Practical SEO. Clear communication. No guesswork.",
  text:
    "I'm building my career on real project work and transparent reporting. When we work together, you'll always know what I'm doing, why it matters and what the data actually shows.",
  reasons: [
    {
      title: "Research first, always",
      description:
        "Every project starts with your business, your customers and the searches that matter — never a copy-pasted checklist.",
      icon: Search,
    },
    {
      title: "Grounded in practice",
      description:
        "I write and publish SEO guides only after using each technique on a live page, and I bring that same hands-on process to your site.",
      icon: BookOpenCheck,
    },
    {
      title: "Technical + marketing",
      description:
        "A Computer Science background plus certified SEO training lets me move between site code and search strategy without hand-offs.",
      icon: CodeXml,
    },
    {
      title: "Honest, plain-English reporting",
      description:
        "No guaranteed rankings and no invented numbers. You get clear updates on what I did, what changed and what is still in progress.",
      icon: ShieldCheck,
    },
  ] as Reason[],
};

/* ------------------------------------------------------------------ */
/* 7. About                                                            */
/* ------------------------------------------------------------------ */

export const about = {
  eyebrow: "About Me",
  heading: "A Little About Me",
  paragraphs: [
    "I'm Shayan Ali Khan, a BS Computer Science student at Virtual University of Pakistan, currently in my fifth semester.",
    "I'm passionate about SEO, digital marketing and modern web technologies. I enjoy understanding how search engines work, researching keywords, optimizing websites and finding ways to improve online visibility.",
    "My goal is to combine SEO, web development and emerging technologies to help businesses build a stronger digital presence. I believe in continuous learning, practical experience and delivering meaningful results.",
    "I also write Learn SEO Today, a public blog where every guide starts with a technique I've just tested on a live page and explains it plainly for beginners.",
  ],
  facts: [
    { icon: GraduationCap, label: "Degree", value: "BS Computer Science (BSCS)" },
    { icon: BookOpen, label: "University", value: "Virtual University of Pakistan" },
    { icon: Clock, label: "Current Status", value: "5th Semester · Currently Studying" },
    { icon: Globe, label: "Languages", value: "English · Urdu · Pashto" },
  ] as { icon: LucideIcon; label: string; value: string }[],
  focus: ["SEO", "AEO", "GEO", "Web Development", "Digital Marketing"],
};

/* ------------------------------------------------------------------ */
/* 8. Tools & Technologies                                             */
/* ------------------------------------------------------------------ */

export type ToolGroup = {
  title: string;
  icon: LucideIcon;
  tools: { title: string; description: string; icon: LucideIcon }[];
};

export const toolGroups: ToolGroup[] = [
  {
    title: "Google Tools",
    icon: ChartColumn,
    tools: [
      {
        title: "Google Search Console",
        description: "Indexing, search queries and site health.",
        icon: ChartColumn,
      },
      {
        title: "Google Keyword Planner",
        description: "Keyword ideas, volume and competition.",
        icon: KeyRound,
      },
      {
        title: "Google Trends",
        description: "Search interest over time and seasonality.",
        icon: TrendingUp,
      },
      {
        title: "Google Search",
        description: "Search intent and SERP analysis.",
        icon: Search,
      },
      {
        title: "Google Analytics 4 (GA4)",
        description: "Traffic, user behavior and conversions.",
        icon: ChartNoAxesCombined,
      },
      {
        title: "Google PageSpeed Insights",
        description: "Core Web Vitals and speed diagnostics.",
        icon: Gauge,
      },
      {
        title: "Google Rich Results Test",
        description: "Validating structured data for rich results.",
        icon: FileCheck2,
      },
    ],
  },
  {
    title: "SEO & Research",
    icon: Search,
    tools: [
      {
        title: "Ahrefs",
        description: "Backlink audits, keywords and competitors.",
        icon: Link2,
      },
      {
        title: "Bing Webmaster Tools",
        description: "Bing indexing and search performance.",
        icon: Globe,
      },
      {
        title: "Screaming Frog SEO Spider",
        description: "Technical SEO crawls and site audits.",
        icon: Bug,
      },
    ],
  },
  {
    title: "AI Assistants",
    icon: Sparkles,
    tools: [
      {
        title: "ChatGPT",
        description: "Content drafting and research support.",
        icon: Bot,
      },
      {
        title: "Google Gemini",
        description: "Research and everyday problem-solving.",
        icon: Sparkles,
      },
      {
        title: "Perplexity AI",
        description: "Source-backed research and fact-checking.",
        icon: MessageSquareText,
      },
    ],
  },
  {
    title: "Web Development",
    icon: CodeXml,
    tools: [
      {
        title: "HTML & CSS",
        description: "Semantic, responsive layouts built mobile-first.",
        icon: PanelsTopLeft,
      },
      {
        title: "JavaScript & TypeScript",
        description: "Interactive, type-safe front-end behaviour.",
        icon: Braces,
      },
      {
        title: "React",
        description: "Component-based interfaces and web apps.",
        icon: Component,
      },
      {
        title: "Git & GitHub",
        description: "Version control and a clean deployment workflow.",
        icon: GitBranch,
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  detail: string;
  detailIcon: "industry" | "calendar";
  status?: { label: string; tone: "progress" };
  description: string;
  points?: string[];
  tags?: string[];
  icon: LucideIcon;
  featured?: boolean;
  cta?: { label: string; to: string };
};

export const experiences: ExperienceItem[] = [
  {
    id: "dentx",
    role: "SEO Project Lead",
    company: "The Dentx Studio",
    detail: "Dental Healthcare",
    detailIcon: "industry",
    status: { label: "In Progress", tone: "progress" },
    description:
      "Working on the SEO of The Dentx Studio, a dental clinic website. My work focuses on improving search visibility, keyword research and website optimization.",
    tags: [
      "Keyword research",
      "On-page SEO",
      "Website optimization",
      "Search visibility improvements",
    ],
    icon: Target,
    featured: true,
    cta: { label: "View Case Study", to: CASE_STUDY_PATH },
  },
  {
    id: "rehman",
    role: "Digital Marketing Executive",
    company: "Rehman Marketing Agency",
    detail: "Mar 2025 – Jul 2025",
    detailIcon: "calendar",
    description: "",
    points: [
      "Managed Facebook business pages, content and paid ad campaigns.",
      "Handled customer chats to support lead generation.",
    ],
    icon: Megaphone,
  },
];

/* ------------------------------------------------------------------ */
/* 4. Featured Projects                                                */
/* ------------------------------------------------------------------ */

export const featuredProject = {
  name: "The Dentx Studio",
  category: "Dental Clinic Website SEO",
  description:
    "SEO-related work focused on website optimization and improving online search visibility.",
  status: "In Progress",
  websiteUrl: DENTX_URL,
  websiteLabel: DENTX_LABEL,
  screenshotsNote: "4 screenshots",
  caseStudyPath: CASE_STUDY_PATH,
  focus: [
    "Keyword research",
    "On-page SEO",
    "Website optimization",
    "Search visibility improvements",
  ],
};

export const blogProject = {
  label: "Live Project",
  title: "Learn SEO Today",
  category: "SEO Education Blog",
  description:
    "A public SEO blog I built and write myself. Its 7 published guides explain search fundamentals in plain English — each one starts with a technique I've just used on a live page.",
  guideCount: "7 published guides",
  url: profile.blogUrl,
  urlLabel: profile.blogDisplay,
};

export type ProjectScreenshot = {
  id: string;
  title: string;
  path: string;
  caption: string;
  image: string;
  imageWebp: string;
  width: number;
  height: number;
  alt: string;
};

export const projectScreenshots: ProjectScreenshot[] = [
  {
    id: "home",
    title: "Homepage",
    path: "/",
    caption: "Hero section with the clinic location, dentists and primary booking calls to action.",
    image: "/images/projects/dentx-home-desktop.jpg",
    imageWebp: "/images/projects/dentx-home-desktop.webp",
    width: 1440,
    height: 900,
    alt: "The Dentx Studio homepage with the headline “Dental care in Peshawar that starts with you”, portraits of the two dentists and Book a Visit and Meet Your Dentists buttons",
  },
  {
    id: "treatments",
    title: "Treatments overview",
    path: "/#services",
    caption: "Treatment cards covering check-ups, fillings, extractions, implants, crowns and cosmetic dentistry.",
    image: "/images/projects/dentx-treatments-desktop.jpg",
    imageWebp: "/images/projects/dentx-treatments-desktop.webp",
    width: 1440,
    height: 900,
    alt: "The Dentx Studio treatments section headed “Dental treatments at The Dentx Studio” with cards for check-ups and cleaning, fillings and root canals, extractions and oral surgery, dental implants, crowns, veneers and dentures, and cosmetic dentistry",
  },
  {
    id: "dental-implants",
    title: "Dental implants page",
    path: "/services/dental-implants",
    caption: "Dedicated treatment page focused on dental implants in Peshawar and Hayatabad.",
    image: "/images/projects/dentx-dental-implants-desktop.jpg",
    imageWebp: "/images/projects/dentx-dental-implants-desktop.webp",
    width: 1440,
    height: 900,
    alt: "The Dentx Studio dental implants treatment page headed “Dental implants in Peshawar” with an introduction and the start of the How it works section",
  },
  {
    id: "contact",
    title: "Contact page",
    path: "/contact",
    caption: "Contact page with clinic address, phone and WhatsApp details, opening hours and booking options.",
    image: "/images/projects/dentx-contact-desktop.jpg",
    imageWebp: "/images/projects/dentx-contact-desktop.webp",
    width: 1440,
    height: 900,
    alt: "The Dentx Studio contact page headed “Visit us in Hayatabad, Peshawar” with clinic address, phone and WhatsApp number and opening hours cards below",
  },
];

export const futureProjects = [
  {
    label: "Future Project · 01",
    title: "SEO Project",
    note: "Reserved for an upcoming SEO project. Details will be added here once the work is ready to share.",
  },
  {
    label: "Future Project · 02",
    title: "Web Development Project",
    note: "Reserved for an upcoming web development project. Details will be added here when available.",
  },
];

/* ------------------------------------------------------------------ */
/* 5. Case Studies & Results                                           */
/* ------------------------------------------------------------------ */

export const resultsSection = {
  eyebrow: "Case Studies & Results",
  heading: "Results you can verify.",
  lead:
    "I only publish numbers I can stand behind. The Dentx Studio engagement is still in progress, so this section shows the work underway and how its outcomes will be measured — not invented metrics.",
  caseSummary:
    "SEO work focused on improving search visibility for a dental clinic website — keyword research, on-page SEO and website optimization are underway while the project is in progress.",
  frameworkEyebrow: "Measurement",
  frameworkHeading: "What gets measured",
  frameworkText:
    "When The Dentx Studio results are ready, they'll be reported from the tools that track the work — not estimates or screenshots without context.",
  metrics: [
    {
      title: "Google Search Console",
      description: "Impressions, clicks, CTR and average position for target queries.",
      icon: ChartColumn,
    },
    {
      title: "Google Analytics 4",
      description: "Organic sessions and enquiries from visitors who found the site in search.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Ahrefs",
      description: "Keyword rankings, visibility and backlink profile growth.",
      icon: TrendingUp,
    },
    {
      title: "Technical health",
      description:
        "Indexing, Core Web Vitals and crawl issues from PageSpeed Insights and Screaming Frog.",
      icon: Gauge,
    },
  ] as { title: string; description: string; icon: LucideIcon }[],
  pendingNote: "No metrics are published until they are confirmed.",
};

/* ------------------------------------------------------------------ */
/* 6. My Process                                                       */
/* ------------------------------------------------------------------ */

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  output: string;
  icon: LucideIcon;
};

export const processSection = {
  eyebrow: "My Process",
  heading: "From first conversation to reported results",
  lead:
    "A clear five-step process so you always know what's happening, why it matters and what comes next.",
  steps: [
    {
      number: "01",
      title: "Discovery",
      description:
        "We start with a short conversation about your business, your customers and what success looks like. I review your website and current search presence so we're working from facts.",
      output: "Goals & scope",
      icon: Compass,
    },
    {
      number: "02",
      title: "Audit",
      description:
        "I check technical health, on-page setup, content and existing visibility — using tools like Search Console, GA4, Ahrefs and Screaming Frog where access is available.",
      output: "Findings & priorities",
      icon: FileSearch,
    },
    {
      number: "03",
      title: "Strategy",
      description:
        "You get a clear, prioritized plan: which keywords and topics to target, which pages to fix or create, and the order that makes sense for your goals.",
      output: "Keyword & action plan",
      icon: Route,
    },
    {
      number: "04",
      title: "Implementation",
      description:
        "I put the plan to work — on-page improvements, content structure, internal links, technical fixes and SEO-ready web development.",
      output: "Work delivered",
      icon: CodeXml,
    },
    {
      number: "05",
      title: "Reporting",
      description:
        "I review what changed in plain English using Search Console, GA4 and ranking data, then set the next priorities. Only verified results are reported.",
      output: "Plain-English report",
      icon: ChartColumn,
    },
  ] as ProcessStep[],
};

/* ------------------------------------------------------------------ */
/* 9. Testimonials                                                     */
/* ------------------------------------------------------------------ */

export const testimonials = {
  eyebrow: "Testimonials",
  heading: "Client feedback",
  lead: "Genuine feedback from clients and collaborators — published only with permission.",
  emptyTitle: "No public testimonials yet.",
  emptyText:
    "The Dentx Studio project is still in progress, so I haven't collected public client quotes yet. I'd rather keep this space honest than fill it with feedback that isn't real. Verified testimonials will appear here as projects wrap up.",
  inviteText: "Have we worked together before?",
  inviteLinkLabel: "Share your feedback",
};

/* ------------------------------------------------------------------ */
/* 10. Contact                                                         */
/* ------------------------------------------------------------------ */

export const contactSection = {
  eyebrow: "Contact",
  heading: "Let's Work Together",
  lead:
    "Have a website that isn't pulling its weight in search, or a project ready to launch? Tell me what you're working on and I'll reply with practical next steps.",
  steps: [
    {
      number: "01",
      title: "Share your goals",
      text: "Send a message with your website, if you have one, and what you want to improve.",
    },
    {
      number: "02",
      title: "Get a clear reply",
      text: "I'll review it and reply with honest next steps — no pressure and no jargon.",
    },
    {
      number: "03",
      title: "Plan the work",
      text: "If it's a good fit, we agree on scope, timeline and what happens first.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Education & Certification                                           */
/* ------------------------------------------------------------------ */

export const education = {
  eyebrow: "Learning & Credentials",
  heading: "Education & Certifications",
  lead: "Formal computer science education paired with practical, certified SEO training.",
  degree: "Bachelor of Science in Computer Science (BSCS)",
  status: "Currently Studying",
  semester: "5th Semester",
  facts: [
    { label: "Current Status", value: "Currently Studying" },
    { label: "Semester", value: "5th Semester" },
  ],
};

export const certification = {
  title: "SEO Practical Course",
  provider: "DigiSkills.pk",
  poweredBy: "Powered by Ignite",
  duration: "3 Months",
  description:
    "Completed a three-month practical SEO course through DigiSkills.pk, powered by Ignite, gaining foundational knowledge and practical learning in Search Engine Optimization.",
  image: "/images/seo-certificate.jpg",
  imageWebp: "/images/seo-certificate.webp",
  imageWidth: 1400,
  imageHeight: 990,
  imageAlt:
    "DigiSkills training certificate awarded to Shayan Ali Khan for completing the SEO (Search Engine Optimization) course under the DigiSkills Training Program",
  issueDate: "20 Jul 2026",
  certificateId: "FWGAXH6MK",
  verifyUrl: "https://digiskills.pk/verify",
};

/* ------------------------------------------------------------------ */
/* The Dentx Studio case study                                         */
/* ------------------------------------------------------------------ */

export type SnapshotItem = {
  label: string;
  value: string;
  placeholder: boolean;
  href?: string;
};

export const caseStudy = {
  metaTitle: "The Dentx Studio — SEO Case Study | Shayan Ali Khan",
  metaDescription:
    "Inside Shayan Ali Khan's SEO work for The Dentx Studio, a dental clinic website: keyword research, on-page SEO, website optimization and search visibility improvements. Project in progress.",
  title: "The Dentx Studio",
  category: "Dental Clinic Website SEO",
  intro:
    "SEO-related work focused on website optimization and improving online search visibility. The project is currently in progress, and this page will be updated as verified details become available.",
  overviewHeading: "Helping a dental clinic website earn search visibility",
  overview: [
    "Working on the SEO of The Dentx Studio, a dental clinic website. My work focuses on improving search visibility, keyword research and website optimization.",
    "As the SEO Project Lead, I independently handle the research-led SEO work for this website from planning through execution. Because the project is still in progress, this page shares the scope of work only — no traffic, ranking or business results are claimed.",
  ],
  callout: {
    title: "A note on results",
    text: "Traffic, ranking and business results are not published while the project is in progress. Verified outcomes will be added here once they are available and confirmed.",
  },
  snapshot: [
    { label: "Client", value: "The Dentx Studio", placeholder: false },
    { label: "Industry", value: "Dental Healthcare", placeholder: false },
    { label: "Role", value: "SEO Project Lead", placeholder: false },
    { label: "Status", value: "In Progress", placeholder: false },
    { label: "Website", value: DENTX_LABEL, href: DENTX_URL, placeholder: false },
    { label: "Screenshots", value: "4 screenshots", href: "#screenshots", placeholder: false },
  ] as SnapshotItem[],
  scope: [
    {
      number: "01",
      title: "Keyword Research",
      icon: KeyRound,
      description:
        "Identifying the search terms potential patients may use and mapping them to relevant pages and content.",
    },
    {
      number: "02",
      title: "On-Page SEO",
      icon: FileText,
      description:
        "Optimizing page titles, headings, content structure and internal links so each page is clear for users and search engines.",
    },
    {
      number: "03",
      title: "Website Optimization",
      icon: Gauge,
      description:
        "Reviewing site structure, usability and technical foundations so the website is easier to crawl and use.",
    },
    {
      number: "04",
      title: "Search Visibility Improvements",
      icon: Target,
      description:
        "Applying SEO improvements that aim to help the clinic website appear for relevant searches — with no guaranteed rankings or results.",
    },
  ],
  screenshotsHeading: "Website & screenshots",
  screenshotsText:
    "Live captures from thedentxstudio.com — homepage, treatments overview, dental implants page and contact page. Select any screenshot to open it in full size.",
};

export const notFoundMeta = {
  title: "Page Not Found | Shayan Ali Khan",
  description:
    "The page you are looking for could not be found. Explore the portfolio of Shayan Ali Khan, SEO, GEO, AEO & Web Development Specialist.",
};
