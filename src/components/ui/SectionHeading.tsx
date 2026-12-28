type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const classes = [
    "section-heading",
    align === "center" ? "section-heading--center" : "",
    tone === "dark" ? "section-heading--on-dark" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {lead ? <p className="section-heading__lead">{lead}</p> : null}
    </div>
  );
}
