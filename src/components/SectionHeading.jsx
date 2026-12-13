export default function SectionHeading({ eyebrow, title, text, centered = false }) {
  return <div className={`section-heading ${centered ? "text-center mx-auto" : ""}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}
