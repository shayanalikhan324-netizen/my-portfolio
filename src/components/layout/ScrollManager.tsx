import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Handles scroll behaviour on navigation:
 * - scrolls to the section when the URL contains a hash
 * - returns to the top when moving to a new page
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const firstRender = useRef(true);

  // Let the browser's own scroll restoration step aside.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      firstRender.current = false;
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let frameOne = 0;
    let frameTwo = 0;

    // Wait two frames so the destination page has rendered before scrolling.
    frameOne = window.requestAnimationFrame(() => {
      frameTwo = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          // On the very first load, jump straight to the section.
          const instant = firstRender.current;
          target.scrollIntoView({
            behavior: instant ? "auto" : behavior,
            block: "start",
          });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
        firstRender.current = false;
      });
    });

    return () => {
      window.cancelAnimationFrame(frameOne);
      window.cancelAnimationFrame(frameTwo);
    };
  }, [pathname, hash, key]);

  return null;
}
