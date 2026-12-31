type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  as?: "h2" | "h3";
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  as: Tag = "h2",
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const classes = [
    "section-heading",
    Tag === "h3" ? "section-heading--sub" : "",
    align === "center" ? "section-heading--center" : "",
    tone === "dark" ? "section-heading--on-dark" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <span className="eyebrow">{eyebrow}</span>
      <Tag id={id} className="section-heading__title">
        {title}
      </Tag>
      {lead ? <p className="section-heading__lead">{lead}</p> : null}
    </div>
  );
}
