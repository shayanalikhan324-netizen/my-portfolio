import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Mail } from "lucide-react";
import { navLinks, profile } from "../../data/site";
import { LinkedInIcon, WhatsAppIcon } from "../ui/BrandIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="brand brand--light">
              <span className="brand__mark" aria-hidden="true">
                SA
              </span>
              <span className="brand__text">
                <span className="brand__name">Shayan Ali Khan</span>
                <span className="brand__role">SEO, GEO, AEO &amp; Web Development Specialist</span>
              </span>
            </Link>
            <p className="site-footer__tagline">
              Building digital presence and driving organic growth through SEO, modern web
              technologies and continuous learning.
            </p>
            <ul className="footer-social" aria-label="Social links">
              <li>
                <a
                  className="footer-social__link"
                  href={`mailto:${profile.email}`}
                  aria-label="Email Shayan Ali Khan"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  className="footer-social__link"
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Shayan Ali Khan on WhatsApp (opens in a new tab)"
                >
                  <WhatsAppIcon size={18} />
                </a>
              </li>
              <li>
                <a
                  className="footer-social__link"
                  href={profile.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Learn SEO Today blog (opens in a new tab)"
                >
                  <BookOpen size={18} aria-hidden="true" />
                </a>
              </li>
              <li>
                {profile.linkedinUrl ? (
                  <a
                    className="footer-social__link"
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile (opens in a new tab)"
                  >
                    <LinkedInIcon size={18} />
                  </a>
                ) : (
                  <span
                    className="footer-social__link footer-social__link--disabled"
                    role="img"
                    aria-label="LinkedIn — profile coming soon"
                    title="LinkedIn profile coming soon"
                  >
                    <LinkedInIcon size={18} />
                  </span>
                )}
              </li>
            </ul>
          </div>

          <nav className="site-footer__col" aria-label="Footer navigation">
            <h2 className="site-footer__title">Explore</h2>
            <ul className="site-footer__links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link to={`/#${link.id}`}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__title">Connect</h2>
            <ul className="site-footer__links">
              <li>
                <a href={`mailto:${profile.email}`} className="site-footer__connect">
                  <Mail size={16} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__connect"
                >
                  <WhatsAppIcon size={16} />
                  <span>{profile.whatsappDisplay}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__connect"
                >
                  <BookOpen size={16} aria-hidden="true" />
                  <span>Learn SEO Today</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__connect"
                  >
                    <LinkedInIcon size={16} />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    className="site-footer__connect site-footer__connect--disabled"
                    aria-disabled="true"
                    title="LinkedIn profile coming soon"
                  >
                    <LinkedInIcon size={16} />
                    <span>LinkedIn</span>
                    <span className="soon-tag soon-tag--dark">Soon</span>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} Shayan Ali Khan. All rights reserved.</p>
          <p>Designed &amp; built with React and TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
