import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import TechnologyList from "@/components/TechnologyList";
import SectionHeading from "@/components/SectionHeading";
import ExperienceMediaPreview from "@/components/ExperienceMediaPreview";
import MediaDialog from "@/components/ProjectMediaDialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { useExperienceTimeline } from "@/hooks/use-experience-timeline";
import type { PortfolioMedia } from "@/types/media";

function highlight(text: string, emphasis: string) {
  const index = text.indexOf(emphasis);
  if (index < 0) return text;
  return <>{text.slice(0, index)}<strong>{emphasis}</strong>{text.slice(index + emphasis.length)}</>;
}

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeMedia, setActiveMedia] = useState<PortfolioMedia | null>(null);
  const mediaTrigger = useRef<HTMLButtonElement>(null);
  const timeline = useExperienceTimeline();

  function renderMedia(media: PortfolioMedia) {
    return (
      <figure key={media.src} className="career-figure">
        <ExperienceMediaPreview media={media} viewerOpen={activeMedia !== null} onOpen={(selected, trigger) => {
          mediaTrigger.current = trigger;
          setActiveMedia(selected);
        }} />
      </figure>
    );
  }

  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-heading">
      <SectionHeading id="experience-heading" number="02" title="Experience" className="experience-section-heading" />
      <div className="career-timeline" ref={timeline}>
        <div className="career-rail" aria-hidden="true"><span /></div>
        {(["Professional Experience", "Student Teams & Research"] as const).map(group => (
          <div className="career-group" key={group}>
            <h3>{group}</h3>
            {experiences.filter(entry => entry.group === group).map(entry => (
              <Collapsible key={entry.id} asChild open={expandedId === entry.id}
                onOpenChange={open => setExpandedId(open ? entry.id : null)}>
                <article className="career-entry" id={entry.anchorId} data-experience-entry="" data-incoming={entry.incoming} data-media={Boolean(entry.media || entry.logo)}
                  tabIndex={-1} aria-labelledby={entry.anchorId + "-heading"}>
                  <span className="career-node" data-timeline-node="" aria-hidden="true" />
                  <header>
                    <p className="career-date">
                      <span className="career-period">{entry.dates.replace(" - ", " – ")}</span>
                      <span className="career-period-short">{entry.dates.replace(" - ", " – ").replace(/[A-Za-z]+(?= \d{4})/g, month => month.slice(0, 3))}</span>
                      {entry.location && <span>{entry.location}</span>}
                    </p>
                    <h4 id={entry.anchorId + "-heading"}>{entry.company}</h4>
                    <p className="career-role">{entry.title}</p>
                  </header>
                  <div className="career-result">
                    <ul className="experience-bullets">
                      {entry.defaultBullets.map(bullet => <li key={bullet}>{entry.incoming === true ? bullet : highlight(bullet, entry.emphasis)}</li>)}
                    </ul>
                    {entry.incoming !== true && <div className="career-actions">
                      <CollapsibleTrigger className="experience-details-toggle">
                        {entry.detailLabel}<span className="sr-only"> for {entry.company}</span><span className="disclosure-mark" aria-hidden="true" />
                      </CollapsibleTrigger>
                      {entry.projectId && <a href={"#project-" + entry.projectId + "-title"}>Explore {projects.find(project => project.id === entry.projectId)?.title} <ArrowDown size={15} aria-hidden="true" /></a>}
                      {entry.contributionUrl && (
                        <a className="career-contribution" href={entry.contributionUrl} target="_blank" rel="noopener noreferrer">
                          View my contribution <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>}
                  </div>
                  {entry.incoming !== true && <CollapsibleContent className="detail-reveal career-details">
                    <div className="career-detail-body">
                      <dl className="career-notes">
                        {entry.notes.map(note => (
                          <div key={note.topic}><dt>{note.topic}</dt><dd>{note.text}</dd></div>
                        ))}
                      </dl>
                      {entry.secondaryMedia?.map(renderMedia)}
                      <TechnologyList items={entry.techStack} />
                    </div>
                  </CollapsibleContent>}
                  {entry.logo && <img className="career-logo" {...entry.logo} loading="lazy" decoding="async" />}
                  {entry.media && renderMedia(entry.media)}
                </article>
              </Collapsible>
            ))}
          </div>
        ))}
      </div>
      <MediaDialog media={activeMedia} onClose={() => setActiveMedia(null)} returnFocus={mediaTrigger} returnSection="Experience" />
    </section>
  );
}
