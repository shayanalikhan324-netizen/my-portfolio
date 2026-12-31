import {
  useId,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { ArrowRight, ArrowUpRight, BookOpen, CircleCheck, Info, Mail, Send } from "lucide-react";
import { contactSection, profile } from "../../data/site";
import { LinkedInIcon, WhatsAppIcon } from "../ui/BrandIcons";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

/* ------------------------------------------------------------------ */
/* Contact channels                                                    */
/* ------------------------------------------------------------------ */

type Channel = {
  key: string;
  label: string;
  value: string;
  note?: string;
  href?: string;
  external?: boolean;
  icon: ReactNode;
};

const channels: Channel[] = [
  {
    key: "email",
    label: "Professional Email",
    value: profile.email,
    note: "Opens your email app",
    href: `mailto:${profile.email}`,
    icon: <Mail size={20} aria-hidden="true" />,
  },
  profile.linkedinUrl
    ? {
        key: "linkedin",
        label: "LinkedIn",
        value: "View LinkedIn profile",
        note: "Connect professionally",
        href: profile.linkedinUrl,
        external: true,
        icon: <LinkedInIcon size={20} />,
      }
    : {
        key: "linkedin",
        label: "LinkedIn",
        value: "Profile coming soon",
        note: "LinkedIn URL will be added here.",
        icon: <LinkedInIcon size={20} />,
      },
  {
    key: "whatsapp",
    label: "WhatsApp",
    value: profile.whatsappDisplay,
    note: "Chat on WhatsApp",
    href: profile.whatsappUrl,
    external: true,
    icon: <WhatsAppIcon size={20} />,
  },
  {
    key: "blog",
    label: "Blog",
    value: profile.blogName,
    note: profile.blogDisplay,
    href: profile.blogUrl,
    external: true,
    icon: <BookOpen size={20} aria-hidden="true" />,
  },
];

/* ------------------------------------------------------------------ */
/* Contact form helpers                                                */
/* ------------------------------------------------------------------ */

type FormValues = { name: string; email: string; subject: string; message: string };
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: FormValues = { name: "", email: "", subject: "", message: "" };
const FIELD_ORDER: FieldName[] = ["name", "email", "subject", "message"];

function validateField(field: FieldName, values: FormValues): string | undefined {
  const value = values[field].trim();

  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length < 2) return "Please enter at least 2 characters.";
      return undefined;
    case "email":
      if (!value) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "Please enter a valid email address.";
      return undefined;
    case "subject":
      return undefined;
    case "message":
      if (!value) return "Please tell me a little about your project or opportunity.";
      if (value.length < 10) return "Please add a little more detail (at least 10 characters).";
      return undefined;
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  }
  return errors;
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Contact() {
  const uid = useId();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [opened, setOpened] = useState(false);

  const fieldId = (field: FieldName) => `${uid}-${field}`;
  const errorId = (field: FieldName) => `${uid}-${field}-error`;

  const handleChange =
    (field: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      const nextValues = { ...values, [field]: value };
      setValues(nextValues);
      setOpened(false);

      setErrors((previous) => {
        if (!previous[field]) return previous;
        const next = { ...previous };
        const error = validateField(field, nextValues);
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    };

  const handleBlur =
    (field: FieldName) => (_event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setErrors((previous) => {
        // Only show a message on blur if the field is filled or already flagged.
        if (!previous[field] && !values[field].trim()) return previous;
        const next = { ...previous };
        const error = validateField(field, values);
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setOpened(false);
      const targetId = fieldId(firstInvalid);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.focus();
      });
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim() || `Portfolio enquiry from ${name}`;
    const body = `Hi Shayan,\n\n${values.message.trim()}\n\n—\n${name}\n${email}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setOpened(true);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={contactSection.eyebrow}
            title={contactSection.heading}
            lead={contactSection.lead}
            id="contact-title"
          />
        </Reveal>

        <ol className="contact-steps" aria-label="How the enquiry process works">
          {contactSection.steps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 70}>
              <article className="contact-step">
                <span className="contact-step__number" aria-hidden="true">
                  {step.number}
                </span>
                <div className="contact-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        <div className="contact__layout">
          <div className="contact__channels">
            {channels.map((channel, index) => (
              <Reveal key={channel.key} delay={index * 70}>
                {channel.href ? (
                  <a
                    className="channel-card"
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className="channel-card__icon">{channel.icon}</span>
                    <span className="channel-card__text">
                      <span className="channel-card__label">{channel.label}</span>
                      <strong>{channel.value}</strong>
                      {channel.note ? <span className="channel-card__note">{channel.note}</span> : null}
                    </span>
                    <span className="channel-card__arrow" aria-hidden="true">
                      {channel.external ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}
                    </span>
                    {channel.external ? (
                      <span className="sr-only">(opens in a new tab)</span>
                    ) : null}
                  </a>
                ) : (
                  <div className="channel-card channel-card--placeholder" aria-disabled="true">
                    <span className="channel-card__icon">{channel.icon}</span>
                    <span className="channel-card__text">
                      <span className="channel-card__label">{channel.label}</span>
                      <strong>{channel.value}</strong>
                      {channel.note ? <span className="channel-card__note">{channel.note}</span> : null}
                    </span>
                    <span className="soon-tag">Soon</span>
                  </div>
                )}
              </Reveal>
            ))}

            <Reveal delay={300}>
              <p className="contact__note">
                <Info size={15} aria-hidden="true" />
                <span>
                  Prefer writing directly? Email{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <form className="contact-form" noValidate onSubmit={handleSubmit} aria-labelledby="contact-form-title">
              <div className="contact-form__head">
                <h3 id="contact-form-title">Send a Message</h3>
                <p>Fill in the form and your email app will open with the message ready to send.</p>
              </div>

              <div className="form-grid">
                <div className={`field${errors.name ? " field--invalid" : ""}`}>
                  <label htmlFor={fieldId("name")}>
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={fieldId("name")}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange("name")}
                    onBlur={handleBlur("name")}
                    aria-required="true"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? errorId("name") : undefined}
                  />
                  {errors.name ? (
                    <p className="field__error" id={errorId("name")}>
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className={`field${errors.email ? " field--invalid" : ""}`}>
                  <label htmlFor={fieldId("email")}>
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={fieldId("email")}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange("email")}
                    onBlur={handleBlur("email")}
                    aria-required="true"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? errorId("email") : undefined}
                  />
                  {errors.email ? (
                    <p className="field__error" id={errorId("email")}>
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="field field--full">
                  <label htmlFor={fieldId("subject")}>Subject</label>
                  <input
                    id={fieldId("subject")}
                    name="subject"
                    type="text"
                    placeholder="What is this about? (optional)"
                    value={values.subject}
                    onChange={handleChange("subject")}
                    onBlur={handleBlur("subject")}
                  />
                </div>

                <div className={`field field--full${errors.message ? " field--invalid" : ""}`}>
                  <label htmlFor={fieldId("message")}>
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id={fieldId("message")}
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project, opportunity or question…"
                    value={values.message}
                    onChange={handleChange("message")}
                    onBlur={handleBlur("message")}
                    aria-required="true"
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? errorId("message") : undefined}
                  />
                  {errors.message ? (
                    <p className="field__error" id={errorId("message")}>
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="contact-form__footer">
                <button type="submit" className="btn btn--primary btn--lg contact-form__submit">
                  Send Message
                  <Send size={17} aria-hidden="true" />
                </button>
                <p className="contact-form__privacy">
                  <Info size={15} aria-hidden="true" />
                  <span>This form does not store any data — it opens your email app to send the message.</span>
                </p>
              </div>

              <div aria-live="polite">
                {opened ? (
                  <p className="form-status form-status--success">
                    <CircleCheck size={18} aria-hidden="true" />
                    <span>
                      Your email app should now be open with the message ready to send. If nothing
                      happened, email me directly at{" "}
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                    </span>
                  </p>
                ) : hasErrors ? (
                  <p className="form-status form-status--error">
                    <Info size={18} aria-hidden="true" />
                    <span>Please fix the highlighted fields and try again.</span>
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
