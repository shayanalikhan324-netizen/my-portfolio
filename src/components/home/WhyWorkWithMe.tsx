import { whyWorkWithMe } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function WhyWorkWithMe() {
  return (
    <section id="why-me" className="section section--dark why" aria-labelledby="why-title">
      <div className="why__bg" aria-hidden="true">
        <span className="why__grid" />
        <span className="why__glow" />
      </div>

      <div className="container why__inner">
        <div className="why__copy">
          <Reveal>
            <SectionHeading
              eyebrow={whyWorkWithMe.eyebrow}
              title={whyWorkWithMe.heading}
              id="why-title"
              tone="dark"
            />
          </Reveal>

          <Reveal delay={80}>
            <p className="why__text">{whyWorkWithMe.text}</p>
          </Reveal>
        </div>

        <ul className="why__points">
          {whyWorkWithMe.reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Reveal as="li" key={reason.title} delay={100 + index * 70}>
                <article className="why-point">
                  <span className="why-point__icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div className="why-point__body">
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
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
