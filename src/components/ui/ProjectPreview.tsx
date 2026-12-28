import { Lock } from "lucide-react";
import { DENTX_LABEL, projectScreenshots } from "../../data/site";

/**
 * Browser-framed preview of the live The Dentx Studio homepage.
 * Real captures live in public/images/projects/.
 */
export default function ProjectPreview() {
  const shot = projectScreenshots[0];

  return (
    <figure className="project-preview">
      <div className="project-preview__bar" aria-hidden="true">
        <span className="project-preview__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="project-preview__address">
          <Lock size={11} aria-hidden="true" />
          {DENTX_LABEL}
        </span>
      </div>

      <div className="project-preview__shot">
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
      </div>
    </figure>
  );
}
