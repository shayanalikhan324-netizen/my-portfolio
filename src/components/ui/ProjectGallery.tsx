import { Lock, Maximize2 } from "lucide-react";
import { DENTX_LABEL, projectScreenshots } from "../../data/site";
import Reveal from "./Reveal";

/**
 * Gallery of live The Dentx Studio website captures used on the case study.
 * The first and last items span the full grid width for a balanced layout.
 */
export default function ProjectGallery() {
  const lastIndex = projectScreenshots.length - 1;

  return (
    <div className="case-gallery">
      {projectScreenshots.map((shot, index) => {
        const wide = index === 0 || index === lastIndex;

        return (
          <Reveal
            key={shot.id}
            className={`case-gallery__item${wide ? " case-gallery__item--wide" : ""}`}
            delay={(index % 2) * 80}
          >
            <figure className="shot-card">
              <a
                className="shot-card__frame"
                href={shot.image}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="shot-card__bar">
                  <span className="shot-card__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="shot-card__url">
                    <Lock size={11} aria-hidden="true" />
                    {DENTX_LABEL}
                    {shot.path}
                  </span>
                  <span className="shot-card__expand" aria-hidden="true">
                    <Maximize2 size={14} aria-hidden="true" />
                  </span>
                </span>
                <span className="shot-card__image">
                  <picture>
                    <source srcSet={shot.imageWebp} type="image/webp" />
                    <img
                      src={shot.image}
                      width={shot.width}
                      height={shot.height}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </span>
                <span className="sr-only">
                  — open the {shot.title} screenshot in full size (opens in a new tab)
                </span>
              </a>
              <figcaption className="shot-card__caption">
                <strong>{shot.title}</strong>
                <span>{shot.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
}
