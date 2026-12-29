import { experiences } from "@/data/experience";

export default function ExperienceStrip() {
  return (
    <nav className="experience-strip" aria-label="Experience at">
      <span className="experience-strip-label" aria-hidden="true">Experience at</span>
      <ul role="list">
        {experiences.map((experience) => (
          <li key={experience.id}>
            <a href={`#${experience.anchorId}`} aria-label={`View experience at ${experience.company}`}>
              {experience.logo && (
                <img src={experience.logo.src} alt="" width={experience.logo.width}
                  height={experience.logo.height} loading="lazy" decoding="async" />
              )}
              <span>{experience.stripName}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
