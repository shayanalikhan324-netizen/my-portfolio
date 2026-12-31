import { Link } from "react-router-dom";
import { ArrowRight, CircleCheck } from "lucide-react";
import { services } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="section section--soft services" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.heading}
            lead={services.lead}
            id="services-title"
          />
        </Reveal>

        <div className="services__grid">
          {services.items.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.tag} delay={index * 80}>
                <article className="service-card">
                  <div className="service-card__top">
                    <span className="service-card__icon">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span className="service-card__number" aria-hidden="true">
                      {service.number}
                    </span>
                  </div>

                  <span className="service-card__tag">{service.tag}</span>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__outcome">{service.outcome}</p>
                  <p className="service-card__desc">{service.description}</p>

                  <ul className="service-card__list" aria-label={`${service.title} deliverables`}>
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <CircleCheck size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="services__cta">
            <span>Not sure which service fits?</span>{" "}
            <Link to="/#contact" className="text-link">
              Tell me what you want to improve
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
