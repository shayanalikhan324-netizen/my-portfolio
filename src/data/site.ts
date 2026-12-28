import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Bot,
  Bug,
  ChartColumn,
  ChartNoAxesCombined,
  Clock,
  CodeXml,
  FileCheck2,
  FileText,
  Gauge,
  Globe,
  GraduationCap,
  KeyRound,
  Link2,
  Megaphone,
  MessageSquareText,
  Search,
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
    "Portfolio of Shayan Ali Khan — SEO, GEO, AEO & Web Development Specialist and BSCS student at Virtual University of Pakistan. Explore SEO skills, experience with The Dentx Studio, certification and projects.",
};

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavLink = { id: string; label: string };

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const sectionIds = navLinks.map((link) => link.id);

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  badge: "Open to opportunities",
  name: "Shayan Ali Khan",
  role: "SEO, GEO, AEO & Web Development Specialist",
  headlineTop: "Building Digital Presence.",
  headlineBottom: "Driving Organic Growth.",
  intro:
    "I'm a Computer Science student passionate about Search Engine Optimization, digital growth and modern web technologies. I work on improving website visibility through keyword research, on-page SEO, off-page SEO, technical SEO and website optimization.",
  highlights: [
    { value: "BSCS · 5th Semester", label: "Virtual University of Pakistan" },
    { value: "SEO Practical Course", label: "DigiSkills.pk · 3 Months" },
    { value: "The Dentx Studio", label: "SEO Project Lead" },
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  eyebrow: "About Me",
  heading: "A Little About Me",
  paragraphs: [
    "I'm Shayan Ali Khan, a BS Computer Science student at Virtual University of Pakistan, currently in my fifth semester.",
    "I'm passionate about SEO, digital marketing and modern web technologies. I enjoy understanding how search engines work, researching keywords, optimizing websites and finding ways to improve online visibility.",
    "I'm continuously developing my practical skills through real-world projects and learning experiences, with the goal of becoming a skilled SEO, GEO, AEO & Web Development Specialist.",
  ],
  facts: [
    { icon: GraduationCap, label: "Degree", value: "BS Computer Science (BSCS)" },
    { icon: BookOpen, label: "University", value: "Virtual University of Pakistan" },
    { icon: Clock, label: "Current Status", value: "5th Semester · Currently Studying" },
    { icon: Globe, label: "Languages", value: "English · Urdu · Pashto" },
  ] as { icon: LucideIcon; label: string; value: string }[],
  focus: ["SEO", "Digital Marketing", "Modern Web Technologies"],
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = { title: string; description: string; icon: LucideIcon };

export const seoSkills: Skill[] = [
  {
    title: "Search Engine Optimization",
    description:
      "Understanding how search engines crawl, index and rank pages so websites can earn lasting visibility.",
    icon: Search,
  },
  {
    title: "On-Page SEO",
    description:
      "Structuring titles, headings, content and internal links so every page is clear for users and search engines.",
    icon: FileText,
  },
  {
    title: "Off-Page SEO",
    description:
      "Building authority and credibility through quality backlinks and a consistent, trustworthy online presence.",
    icon: Link2,
  },
  {
    title: "Keyword Research",
    description:
      "Finding the terms real people search for and mapping them to the right pages and content.",
    icon: KeyRound,
  },
  {
    title: "Website Optimization",
    description:
      "Improving site structure, speed and technical foundations for smoother experiences and better crawling.",
    icon: Gauge,
  },
];

export type ToolGroup = {
  title: string;
  tools: { title: string; description: string; icon: LucideIcon }[];
};

export const toolGroups: ToolGroup[] = [
  {
    title: "Google Tools",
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
/* Projects                                                            */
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
/* Career Goals                                                        */
/* ------------------------------------------------------------------ */

export const careerGoals = {
  eyebrow: "Career Goals",
  heading: "Always Learning. Always Growing.",
  text: "My goal is to combine SEO, web development and emerging technologies to help businesses build a stronger digital presence. I believe in continuous learning, practical experience and delivering meaningful results.",
  pillars: [
    {
      title: "SEO",
      icon: Search,
      description: "Helping businesses earn visibility where their customers are already searching.",
    },
    {
      title: "Web Development",
      icon: CodeXml,
      description: "Building clean, modern websites that support real business goals.",
    },
    {
      title: "Emerging Technologies",
      icon: Sparkles,
      description: "Staying curious and adapting as the digital landscape continues to evolve.",
    },
  ] as { title: string; icon: LucideIcon; description: string }[],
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
