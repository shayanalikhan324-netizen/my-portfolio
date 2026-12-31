import { processSection } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={processSection.eyebrow}
            title={processSection.heading}
            lead={processSection.lead}
            id="process-title"
          />
        </Reveal>

        <ol className="process__steps">
          {processSection.steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal as="li" key={step.number} delay={index * 70}>
                <article className="process-step">
                  <div className="process-step__head">
                    <span className="process-step__icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="process-step__number" aria-hidden="true">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__desc">{step.description}</p>

                  <p className="process-step__output">
                    <span>Output</span>
                    {step.output}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
