import { toolGroups } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Tools() {
  return (
    <section id="tools" className="section tools" aria-labelledby="tools-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Tools & Technologies"
            title="Tools and technologies I work with"
            lead="The platforms, research tools and development stack I use to audit, optimize, build and report on real websites."
            id="tools-title"
          />
        </Reveal>

        <div className="tools__grid">
          {toolGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;

            return (
              <Reveal key={group.title} delay={groupIndex * 80}>
                <article className="tool-group-card">
                  <header className="tool-group-card__head">
                    <span className="tool-group-card__icon">
                      <GroupIcon size={20} aria-hidden="true" />
                    </span>
                    <h3>{group.title}</h3>
                    <span className="tool-group-card__count">{group.tools.length} tools</span>
                  </header>

                  <ul className="tool-grid">
                    {group.tools.map((tool, index) => {
                      const Icon = tool.icon;
                      const tone = (index % 3) + 1;

                      return (
                        <li key={tool.title} className={`tool-tile tool-tile--${tone}`}>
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
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
