interface SectionHeadingProps {
  id: string;
  number: string;
  title: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({ id, number, title, centered = false, className = "" }: SectionHeadingProps) {
  return (
    <h2 id={id} className={`section-heading${centered ? " section-heading-centered" : ""} ${className}`}>
      <span className="section-heading-number" aria-hidden="true">{number} /</span>
      <span className="section-heading-title">{title}</span>
    </h2>
  );
}
