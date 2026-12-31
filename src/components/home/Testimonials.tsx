import { Mail, MessageSquareQuote } from "lucide-react";
import { profile, testimonials } from "../../data/site";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Testimonials() {
  const feedbackHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    "Feedback for Shayan Ali Khan",
  )}`;

  return (
    <section
      id="testimonials"
      className="section section--soft testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            title={testimonials.heading}
            lead={testimonials.lead}
            id="testimonials-title"
          />
        </Reveal>

        <Reveal>
          <article className="testimonials__empty">
            <span className="testimonials__icon" aria-hidden="true">
              <MessageSquareQuote size={28} />
            </span>
            <div className="testimonials__copy">
              <h3>{testimonials.emptyTitle}</h3>
              <p>{testimonials.emptyText}</p>
              <p className="testimonials__invite">
                {testimonials.inviteText}{" "}
                <a className="text-link" href={feedbackHref}>
                  {testimonials.inviteLinkLabel}
                  <Mail size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
