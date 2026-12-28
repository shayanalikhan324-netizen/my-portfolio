import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, CalendarDays, CircleCheck } from "lucide-react";
import { experiences } from "../../data/site";
import { ToothIcon } from "../ui/BrandIcons";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section section--soft experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience"
            lead="Hands-on SEO project work and digital marketing experience — applying what I learn to real websites and campaigns."
            id="experience-title"
          />
        </Reveal>

        <ol className="timeline">
          {experiences.map((item, index) => {
            const Icon = item.icon;
            const isDentx = item.id === "dentx";

            return (
              <li className="timeline__item" key={item.id}>
                <Reveal className="timeline__rail" delay={index * 90}>
                  <span
                    className={`timeline__marker${item.featured ? " timeline__marker--featured" : ""}`}
                    aria-hidden="true"
                  >
                    {isDentx ? <ToothIcon size={21} /> : <Icon size={20} />}
                  </span>
                </Reveal>

                <Reveal delay={index * 90 + 40}>
                  <article className={`exp-card${item.featured ? " exp-card--featured" : ""}`}>
                    <header className="exp-card__head">
                      <div className="exp-card__heading">
                        <h3>{item.role}</h3>
                        <p className="exp-card__company">
                          <Building2 size={16} aria-hidden="true" />
                          <span>{item.company}</span>
                          <span className="exp-card__dot" aria-hidden="true" />
                          {item.detailIcon === "calendar" ? (
                            <CalendarDays size={16} aria-hidden="true" />
                          ) : null}
                          <span>{item.detail}</span>
                        </p>
                      </div>

                      {item.status ? (
                        <span className="status-pill status-pill--progress">
                          <span className="status-pill__dot" aria-hidden="true" />
                          {item.status.label}
                        </span>
                      ) : null}
                    </header>

                    {item.description ? <p className="exp-card__desc">{item.description}</p> : null}

                    {item.points ? (
                      <ul className="exp-card__points">
                        {item.points.map((point) => (
                          <li key={point}>
                            <CircleCheck size={18} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.tags ? (
                      <ul className="tag-list" aria-label="Focus areas">
                        {item.tags.map((tag) => (
                          <li key={tag} className="tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.cta ? (
                      <div className="exp-card__actions">
                        <Link to={item.cta.to} className="btn btn--navy">
                          {item.cta.label}
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
