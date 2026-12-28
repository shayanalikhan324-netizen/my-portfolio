import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  GraduationCap,
  Maximize2,
} from "lucide-react";
import { certification, education } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function EducationCertifications() {
  return (
    <section id="education" className="section section--soft education" aria-labelledby="education-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={education.eyebrow}
            title={education.heading}
            lead={education.lead}
            id="education-title"
            align="center"
          />
        </Reveal>

        <div className="education__grid">
          <Reveal>
            <article className="edu-card">
              <div className="edu-card__top">
                <span className="icon-tile">
                  <GraduationCap size={24} aria-hidden="true" />
                </span>
                <span className="status-pill status-pill--progress">
                  <span className="status-pill__dot" aria-hidden="true" />
                  {education.status}
                </span>
              </div>

              <h3 className="edu-card__degree">{education.degree}</h3>
              <p className="edu-card__institution">
                <Building2 size={17} aria-hidden="true" />
                Virtual University of Pakistan
              </p>

              <dl className="edu-card__facts">
                {education.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="cert-card">
              <div className="cert-card__top">
                <span className="icon-tile icon-tile--blue">
                  <Award size={24} aria-hidden="true" />
                </span>
                <span className="meta-chip">
                  <CalendarDays size={15} aria-hidden="true" />
                  {certification.duration}
                </span>
              </div>

              <h3 className="cert-card__title">{certification.title}</h3>
              <p className="cert-card__provider">
                <span>{certification.provider}</span>
                <span className="cert-card__powered">
                  <BadgeCheck size={15} aria-hidden="true" />
                  {certification.poweredBy}
                </span>
              </p>

              <p className="cert-card__desc">{certification.description}</p>

              <figure className="cert-preview">
                <div className="cert-preview__frame">
                  <picture>
                    <source srcSet={certification.imageWebp} type="image/webp" />
                    <img
                      src={certification.image}
                      width={certification.imageWidth}
                      height={certification.imageHeight}
                      alt={certification.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
                <figcaption className="cert-preview__caption">
                  <span className="cert-preview__meta">
                    <span>
                      <CalendarDays size={14} aria-hidden="true" />
                      Issued {certification.issueDate}
                    </span>
                    <span>Certificate ID: {certification.certificateId}</span>
                  </span>
                  <span className="cert-preview__actions">
                    <a
                      className="cert-preview__link"
                      href={certification.image}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View full size
                      <Maximize2 size={14} aria-hidden="true" />
                    </a>
                    <a
                      className="cert-preview__link"
                      href={certification.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify online
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </span>
                </figcaption>
              </figure>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
