import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  ChevronRight,
  Clock,
  Globe,
  Image as ImageIcon,
  Info,
} from "lucide-react";
import ProjectGallery from "../components/ui/ProjectGallery";
import ProjectPreview from "../components/ui/ProjectPreview";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import {
  CASE_STUDY_PATH,
  DENTX_LABEL,
  DENTX_URL,
  SITE_URL,
  caseStudy,
  projectScreenshots,
} from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";

const schema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "The Dentx Studio — Dental Clinic Website SEO",
  headline: "The Dentx Studio — SEO Case Study",
  description: caseStudy.metaDescription,
  url: `${SITE_URL}${CASE_STUDY_PATH}`,
  creator: {
    "@type": "Person",
    name: "Shayan Ali Khan",
    jobTitle: "SEO, GEO, AEO & Web Development Specialist",
    url: `${SITE_URL}/`,
  },
  about: { "@type": "Organization", name: "The Dentx Studio", url: DENTX_URL },
  keywords:
    "SEO, keyword research, on-page SEO, website optimization, search visibility, dental clinic website",
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", name: "Shayan Ali Khan — Portfolio", url: `${SITE_URL}/` },
};

export default function CaseStudyPage() {
  usePageMeta({
    title: caseStudy.metaTitle,
    description: caseStudy.metaDescription,
    path: CASE_STUDY_PATH,
    type: "article",
    robots: "index, follow",
  });

  return (
    <article className="case-study">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <header className="case-hero">
        <div className="case-hero__bg" aria-hidden="true" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li>
                <Link to="/#projects">Projects</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page">{caseStudy.title}</li>
            </ol>
          </nav>

          <div className="case-hero__inner">
            <div className="case-hero__copy">
              <span className="eyebrow">Case Study</span>
              <h1>{caseStudy.title}</h1>
              <p className="case-hero__subtitle">{caseStudy.category}</p>
              <p className="case-hero__lead">{caseStudy.intro}</p>
              <div className="case-hero__chips">
                <span className="status-pill status-pill--progress">
                  <span className="status-pill__dot" aria-hidden="true" />
                  In Progress
                </span>
                <span className="meta-chip">
                  <Building2 size={15} aria-hidden="true" />
                  Dental Healthcare
                </span>
                <span className="meta-chip">
                  <Briefcase size={15} aria-hidden="true" />
                  SEO Project Lead
                </span>
              </div>
            </div>

            <aside className="snapshot" aria-labelledby="snapshot-title">
              <h2 id="snapshot-title" className="snapshot__title">
                Project Snapshot
              </h2>
              <dl className="snapshot__list">
                {caseStudy.snapshot.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd className={item.placeholder ? "is-placeholder" : undefined}>
                      {item.href?.startsWith("#") ? (
                        <Link className="snapshot__link" to={`${CASE_STUDY_PATH}${item.href}`}>
                          <ImageIcon size={14} aria-hidden="true" />
                          {item.value}
                        </Link>
                      ) : item.href ? (
                        <a
                          className="snapshot__link"
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Globe size={14} aria-hidden="true" />
                          {item.value}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <>
                          {item.placeholder ? <Clock size={14} aria-hidden="true" /> : null}
                          {item.value}
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link to="/#contact" className="btn btn--navy snapshot__cta">
                Discuss a Similar Project
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </header>

      <section className="section case-overview" aria-labelledby="overview-title">
        <div className="container">
          <Reveal>
            <div className="case-overview__inner">
              <div className="case-overview__copy">
                <span className="eyebrow">Overview</span>
                <h2 id="overview-title">{caseStudy.overviewHeading}</h2>
                {caseStudy.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                ))}
              </div>

              <div className="case-callout" role="note" aria-label="Note on results">
                <span className="case-callout__icon">
                  <Info size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>{caseStudy.callout.title}</h3>
                  <p>{caseStudy.callout.text}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft case-scope" aria-labelledby="scope-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Scope of Work"
              title="What I'm Working On"
              lead="The areas of SEO work involved in the project. Only verified activities are listed."
              id="scope-title"
              align="center"
            />
          </Reveal>

          <div className="scope-grid">
            {caseStudy.scope.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.number} delay={index * 80}>
                  <article className="scope-card">
                    <div className="scope-card__top">
                      <span className="scope-card__icon">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="scope-card__number" aria-hidden="true">
                        {item.number}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="screenshots" className="section case-media" aria-labelledby="media-title">
        <div className="container">
          <div className="case-media__grid">
            <Reveal>
              <div className="case-media__copy">
                <span className="eyebrow">Preview</span>
                <h2 id="media-title">{caseStudy.screenshotsHeading}</h2>
                <p>{caseStudy.screenshotsText}</p>

                <ul className="case-media__status">
                  <li>
                    <span className="case-media__status-icon">
                      <Globe size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>Website URL</strong>
                      <a
                        className="case-media__status-link"
                        href={DENTX_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {DENTX_LABEL}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                    <span className="soon-tag soon-tag--live">Live</span>
                  </li>
                  <li>
                    <span className="case-media__status-icon">
                      <ImageIcon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>Project Screenshots</strong>
                      <span>{projectScreenshots.length} screenshots from the live site</span>
                    </div>
                    <span className="soon-tag soon-tag--live">Added</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="case-media__preview">
                <ProjectPreview />
              </div>
            </Reveal>
          </div>

          <ProjectGallery />
        </div>
      </section>

      <section className="case-cta-section" aria-labelledby="case-cta-title">
        <div className="container">
          <Reveal>
            <div className="case-cta">
              <div className="case-cta__copy">
                <span className="eyebrow eyebrow--light">Next Step</span>
                <h2 id="case-cta-title">Have a similar SEO project in mind?</h2>
                <p>Let&apos;s talk about your website and where you want its search presence to go.</p>
              </div>
              <div className="case-cta__actions">
                <Link to="/#contact" className="btn btn--light btn--lg">
                  Start a Conversation
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/#projects" className="btn btn--outline-light btn--lg">
                  Back to Projects
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
