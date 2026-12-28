import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { notFoundMeta } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFoundPage() {
  const location = useLocation();

  usePageMeta({
    title: notFoundMeta.title,
    description: notFoundMeta.description,
    path: location.pathname,
    robots: "noindex, follow",
  });

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <p className="not-found__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <span className="eyebrow">Page Not Found</span>
        <h1 id="not-found-title">This page took a wrong turn.</h1>
        <p className="not-found__text">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you
          back to the portfolio.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary btn--lg">
            Back to Home
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/#projects" className="btn btn--ghost btn--lg">
            View Projects
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
