import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChartColumn, Mail, Search } from "lucide-react";
import { CASE_STUDY_PATH, hero, profile } from "../../data/site";
import { ToothIcon } from "../ui/BrandIcons";

const miniBars = [38, 52, 46, 66, 58, 80, 94];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__grid" />
        <span className="hero__glow hero__glow--one" />
        <span className="hero__glow hero__glow--two" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__badge">
            <span className="hero__pulse" aria-hidden="true" />
            {hero.badge}
          </p>

          <p className="hero__identity">
            <span className="hero__name">{hero.name}</span>
            <span className="hero__divider" aria-hidden="true" />
            <span className="hero__role">{hero.role}</span>
          </p>

          <h1 id="hero-title" className="hero__title">
            {hero.headlineTop}{" "}
            <span className="hero__title-accent">{hero.headlineBottom}</span>
          </h1>

          <p className="hero__intro">{hero.intro}</p>

          <div className="hero__actions">
            <Link to="/#services" className="btn btn--primary btn--lg">
              Explore Services
              <ArrowRight className="btn-icon" size={18} aria-hidden="true" />
            </Link>
            <Link to="/#contact" className="btn btn--ghost btn--lg">
              Start a Project
              <Mail size={18} aria-hidden="true" />
            </Link>
          </div>

          <ul className="hero__highlights" aria-label="Profile highlights">
            {hero.highlights.map((item) => (
              <li key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-wrap">
            <span className="hero__blob" aria-hidden="true" />

            <figure className="hero__portrait">
              <picture>
                <source srcSet={profile.photoWebp} type="image/webp" />
                <img
                  src={profile.photoJpg}
                  width={profile.photoWidth}
                  height={profile.photoHeight}
                  alt="Portrait of Shayan Ali Khan, SEO, GEO, AEO & Web Development Specialist"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </figure>

            <div className="float-card float-card--search" aria-hidden="true">
              <span className="float-card__icon">
                <Search size={18} />
              </span>
              <span className="float-card__text">
                <span className="float-card__label">Search Visibility</span>
                <strong>SEO &amp; Organic Growth</strong>
              </span>
            </div>

            <div className="float-card float-card--analytics" aria-hidden="true">
              <div className="float-card__row">
                <span className="float-card__icon float-card__icon--soft">
                  <ChartColumn size={16} />
                </span>
                <span className="float-card__label">Search Console</span>
                <span className="float-card__tag">Illustrative</span>
              </div>
              <div className="mini-bars">
                {miniBars.map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>

            <Link to={CASE_STUDY_PATH} className="float-card float-card--project">
              <span className="float-card__icon float-card__icon--outline">
                <ToothIcon size={20} />
              </span>
              <span className="float-card__text">
                <span className="float-card__label">Currently working on</span>
                <strong>The Dentx Studio — SEO</strong>
                <span className="float-card__status">
                  <span className="status-dot" aria-hidden="true" />
                  In Progress · View case study
                </span>
              </span>
              <ArrowUpRight className="float-card__arrow" size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
