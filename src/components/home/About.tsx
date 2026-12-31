import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDY_PATH, about, profile } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Experience from "./Experience";
import EducationCertifications from "./EducationCertifications";

export default function About() {
  return (
    <section id="about" className="section section--soft about" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__copy">
          <Reveal>
            <SectionHeading eyebrow={about.eyebrow} title={about.heading} id="about-title" />
          </Reveal>

          <div className="about__text">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 28)} delay={index * 80}>
                <p className={index === 0 ? "about__lead" : undefined}>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <div className="about__focus">
              <span className="about__focus-label">Focus areas</span>
              <ul className="tag-list" aria-label="Focus areas">
                {about.focus.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="about__aside" delay={120}>
          <section className="profile-card" aria-label="Profile overview">
            <div className="profile-card__head">
              <span className="profile-card__monogram" aria-hidden="true">
                SA
              </span>
              <div className="profile-card__who">
                <strong>{profile.name}</strong>
                <span>{profile.title}</span>
              </div>
            </div>

            <dl className="profile-card__facts">
              {about.facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div className="profile-fact" key={fact.label}>
                    <dt>
                      <span className="profile-fact__icon">
                        <Icon size={15} aria-hidden="true" />
                      </span>
                      {fact.label}
                    </dt>
                    <dd>{fact.value}</dd>
                  </div>
                );
              })}
            </dl>

            <Link to={CASE_STUDY_PATH} className="profile-card__link">
              <span className="status-dot" aria-hidden="true" />
              <span className="profile-card__link-text">
                Currently working on <strong>The Dentx Studio</strong>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </section>
        </Reveal>
      </div>

      <div className="container about__journey">
        <Experience />
        <EducationCertifications />
      </div>
    </section>
  );
}
