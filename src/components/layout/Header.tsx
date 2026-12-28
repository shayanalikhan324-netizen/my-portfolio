import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CASE_STUDY_PATH, navLinks, sectionIds } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";

const DESKTOP_QUERY = "(min-width: 1100px)";

function isVisible(element: HTMLElement) {
  return element.getClientRects().length > 0 && window.getComputedStyle(element).visibility !== "hidden";
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isCaseStudy = location.pathname === CASE_STUDY_PATH;
  const activeSection = useActiveSection(sectionIds, isHome);

  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Elevation once the page starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after any navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.key, location.pathname, location.hash]);

  // Close the menu when the viewport becomes desktop-sized.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Focus management, scroll lock, focus trap and Escape handling.
  useEffect(() => {
    if (!menuOpen) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });

    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const getFocusable = () => {
      const nodes: HTMLElement[] = [];
      const header = headerRef.current;
      if (header) {
        nodes.push(...Array.from(header.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")));
      }
      if (panel) {
        nodes.push(...Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")));
      }
      return nodes.filter(isVisible);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && (active === first || !focusable.includes(active as HTMLElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [menuOpen, closeMenu]);

  const isLinkActive = (id: string) =>
    isHome ? activeSection === id : isCaseStudy && id === "projects";

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}
      >
        <div className="container site-header__inner">
          <Link to="/" className="brand" onClick={() => closeMenu()}>
            <span className="brand__mark" aria-hidden="true">
              SA
            </span>
            <span className="brand__text">
              <span className="brand__name">Shayan Ali Khan</span>
              <span className="brand__role">SEO, GEO, AEO &amp; Web Development Specialist</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <ul className="primary-nav__list">
              {navLinks.map((link) => {
                const active = isLinkActive(link.id);
                return (
                  <li key={link.id}>
                    <Link
                      to={`/#${link.id}`}
                      className={`primary-nav__link${active ? " is-active" : ""}`}
                      aria-current={active ? "location" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Link to="/#contact" className="btn btn--primary btn--sm site-header__cta">
              Let&apos;s Connect
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="mobile-layer">
          <div className="nav-backdrop" onClick={() => closeMenu()} aria-hidden="true" />
          <div
            id="mobile-menu"
            ref={panelRef}
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <nav aria-label="Mobile">
              <ul className="mobile-menu__list">
                {navLinks.map((link, index) => {
                  const active = isLinkActive(link.id);
                  return (
                    <li key={link.id} style={{ animationDelay: `${50 + index * 35}ms` }}>
                      <Link
                        to={`/#${link.id}`}
                        className={`mobile-menu__link${active ? " is-active" : ""}`}
                        aria-current={active ? "location" : undefined}
                        onClick={() => closeMenu()}
                      >
                        <span className="mobile-menu__index" aria-hidden="true">
                          0{index + 1}
                        </span>
                        {link.label}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <Link
              to="/#contact"
              className="btn btn--primary btn--lg mobile-menu__cta"
              onClick={() => closeMenu()}
            >
              Let&apos;s Connect
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <p className="mobile-menu__note">SEO, GEO, AEO &amp; Web Development Specialist</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
