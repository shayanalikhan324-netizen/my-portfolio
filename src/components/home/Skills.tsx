import { ChartColumn, Search } from "lucide-react";
import { seoSkills, toolGroups } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Skills & Expertise"
            title="Areas of Expertise"
            lead="A focused skill set built through practical SEO learning, certification and hands-on project work."
            id="skills-title"
            align="center"
          />
        </Reveal>

        <div className="skills__stack">
          <div className="skills__group">
            <Reveal>
              <h3 className="group-title">
                <span className="group-title__icon">
                  <Search size={17} aria-hidden="true" />
                </span>
                SEO Skills
              </h3>
            </Reveal>

            <ul className="skills__grid">
              {seoSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <Reveal
                    as="li"
                    key={skill.title}
                    className={`skill-card${index === 0 ? " skill-card--featured" : ""}`}
                    delay={index * 70}
                  >
                    <span className="skill-card__icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div className="skill-card__body">
                      <h4>{skill.title}</h4>
                      <p>{skill.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <div className="skills__group skills__group--tools">
            <Reveal delay={80}>
              <h3 className="group-title">
                <span className="group-title__icon">
                  <ChartColumn size={17} aria-hidden="true" />
                </span>
                Tools &amp; AI
              </h3>
            </Reveal>

            <Reveal className="tool-card" delay={140}>
              {toolGroups.map((group, groupIndex) => (
                <div className={`tool-group tool-group--${groupIndex + 1}`} key={group.title}>
                  <h4 className="tool-group__title">{group.title}</h4>
                  <ul className="tool-grid">
                    {group.tools.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <li key={tool.title} className={`tool-tile tool-tile--${groupIndex + 1}`}>
                          <span className="tool-tile__icon">
                            <Icon size={17} aria-hidden="true" />
                          </span>
                          <div className="tool-tile__body">
                            <strong>{tool.title}</strong>
                            <p>{tool.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
