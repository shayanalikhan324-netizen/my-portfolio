import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds. */
  delay?: number;
  id?: string;
};

/**
 * Fades and lifts content into view the first time it enters the viewport.
 * Falls back to fully visible content when motion is reduced or
 * IntersectionObserver is unavailable.
 */
export default function Reveal({ as: Tag = "div", children, className = "", delay = 0, id }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof IntersectionObserver === "undefined" || reduceMotion) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add("is-visible");
            observer.unobserve(element);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const classes = className ? `reveal ${className}` : "reveal";
  const style = delay ? ({ transitionDelay: `${delay}ms` } as CSSProperties) : undefined;
  const Component = Tag as ElementType;

  return (
    <Component ref={ref} id={id} className={classes} style={style}>
      {children}
    </Component>
  );
}
