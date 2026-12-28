import { careerGoals } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function CareerGoals() {
  return (
    <section id="career-goals" className="section section--dark goals" aria-labelledby="goals-title">
      <div className="goals__bg" aria-hidden="true">
        <span className="goals__grid" />
        <span className="goals__glow" />
      </div>

      <div className="container goals__inner">
        <div className="goals__copy">
          <Reveal>
            <SectionHeading
              eyebrow={careerGoals.eyebrow}
              title={careerGoals.heading}
              id="goals-title"
              tone="dark"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="goals__text">{careerGoals.text}</p>
          </Reveal>
        </div>

        <ul className="goals__pillars">
          {careerGoals.pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal as="li" key={pillar.title} delay={120 + index * 90}>
                <article className="pillar">
                  <span className="pillar__icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
