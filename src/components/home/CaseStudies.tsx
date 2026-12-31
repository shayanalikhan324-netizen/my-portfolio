import { Link } from "react-router-dom";
import { ArrowUpRight, Globe, Info } from "lucide-react";
import {
  DENTX_LABEL,
  DENTX_URL,
  caseStudy,
  featuredProject,
  resultsSection,
} from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function CaseStudies() {
  return (
    <section id="results" className="section section--soft results" aria-labelledby="results-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={resultsSection.eyebrow}
            title={resultsSection.heading}
            lead={resultsSection.lead}
            id="results-title"
          />
        </Reveal>

        <div className="results__grid">
          <Reveal>
            <article className="result-card">
              <div className="result-card__top">
                <span className="result-card__label">Case Study</span>
                <span className="status-pill status-pill--progress">
                  <span className="status-pill__dot" aria-hidden="true" />
                  {featuredProject.status}
                </span>
              </div>

              <h3 className="result-card__title">{featuredProject.name}</h3>
              <p className="result-card__category">{featuredProject.category}</p>
              <p className="result-card__desc">{resultsSection.caseSummary}</p>

              <ul className="tag-list" aria-label="Work underway">
                {featuredProject.focus.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="result-card__note">
                <span className="result-card__note-icon">
                  <Info size={19} aria-hidden="true" />
                </span>
                <div>
                  <strong>{caseStudy.callout.title}</strong>
                  <p>{caseStudy.callout.text}</p>
                </div>
              </div>

              <div className="result-card__actions">
                <Link to={featuredProject.caseStudyPath} className="btn btn--primary">
                  View Case Study
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a
                  className="btn btn--ghost"
                  href={DENTX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe size={17} aria-hidden="true" />
                  {DENTX_LABEL}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <section className="results-framework" aria-labelledby="framework-title">
              <span className="eyebrow">{resultsSection.frameworkEyebrow}</span>
              <h3 id="framework-title" className="results-framework__title">
                {resultsSection.frameworkHeading}
              </h3>
              <p className="results-framework__text">{resultsSection.frameworkText}</p>

              <ul className="metrics-list">
                {resultsSection.metrics.map((metric) => {
                  const Icon = metric.icon;

                  return (
                    <li key={metric.title} className="metrics-list__item">
                      <span className="metrics-list__icon">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <strong>{metric.title}</strong>
                        <p>{metric.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="results__pending">
                <Info size={15} aria-hidden="true" />
                <span>{resultsSection.pendingNote}</span>
              </p>
            </section>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
