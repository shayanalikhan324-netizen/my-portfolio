import { Link } from "react-router-dom";
import { ArrowUpRight, Globe, Image as ImageIcon, Plus } from "lucide-react";
import { featuredProject, futureProjects } from "../../data/site";
import ProjectPreview from "../ui/ProjectPreview";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Featured Projects"
            lead="A closer look at real project work — starting with an SEO engagement that is currently in progress."
            id="projects-title"
          />
        </Reveal>

        <Reveal>
          <article className="featured-project">
            <div className="featured-project__preview">
              <ProjectPreview />
            </div>

            <div className="featured-project__body">
              <div className="featured-project__top">
                <span className="featured-project__index">Featured Project</span>
                <span className="status-pill status-pill--progress">
                  <span className="status-pill__dot" aria-hidden="true" />
                  {featuredProject.status}
                </span>
              </div>

              <h3 className="featured-project__title">{featuredProject.name}</h3>
              <p className="featured-project__category">{featuredProject.category}</p>
              <p className="featured-project__desc">{featuredProject.description}</p>

              <ul className="tag-list" aria-label="Project focus areas">
                {featuredProject.focus.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>

              <dl className="project-meta">
                <div>
                  <dt>Website</dt>
                  <dd>
                    {featuredProject.websiteUrl ? (
                      <a
                        className="meta-link"
                        href={featuredProject.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe size={15} aria-hidden="true" />
                        {featuredProject.websiteLabel}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="placeholder-value">
                        <Globe size={15} aria-hidden="true" />
                        Link coming soon
                      </span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Screenshots</dt>
                  <dd>
                    <Link
                      className="meta-link"
                      to={`${featuredProject.caseStudyPath}#screenshots`}
                    >
                      <ImageIcon size={15} aria-hidden="true" />
                      {featuredProject.screenshotsNote}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </dd>
                </div>
              </dl>

              <div className="featured-project__actions">
                <Link to={featuredProject.caseStudyPath} className="btn btn--primary">
                  View Case Study
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="future-projects">
          {futureProjects.map((project, index) => (
            <Reveal key={project.label} delay={index * 90}>
              <article className="future-card">
                <div className="future-card__art" aria-hidden="true">
                  <div className="future-card__chrome">
                    <span className="future-card__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="future-card__url" />
                  </div>
                  <div className="future-card__canvas">
                    <span className="future-card__icon">
                      <Plus size={22} />
                    </span>
                  </div>
                </div>

                <div className="future-card__body">
                  <span className="future-card__label">{project.label}</span>
                  <h3>{project.title}</h3>
                  <p>{project.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
