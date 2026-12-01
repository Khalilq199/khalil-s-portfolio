import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ExperienceMediaPreview from "@/components/ExperienceMediaPreview";
import MediaDialog from "@/components/ProjectMediaDialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { experiences } from "@/data/experience";
import { useExperienceTimeline } from "@/hooks/use-experience-timeline";
import type { PortfolioMedia } from "@/types/media";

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
                <article className="career-entry" id={entry.anchorId} data-experience-entry="" data-media={Boolean(entry.media)}
                  tabIndex={-1} aria-labelledby={entry.anchorId + "-heading"}>
                  <span className="career-node" data-timeline-node="" aria-hidden="true" />
                  <header>
                    <p className="career-date">{entry.dates.replace(" - ", " – ")}{entry.location && " · " + entry.location}</p>
                    <h4 id={entry.anchorId + "-heading"}>{entry.company}</h4>
                    <p className="career-role">{entry.title}</p>
                  </header>
                  <div className="career-result">
                    <ul className="experience-bullets">
                      {entry.defaultBullets.map(bullet => <li key={bullet}>{bullet}</li>)}
                    </ul>
                    <p className="experience-technologies">{entry.featuredTechnologies.join(" · ")}</p>
                    <div className="career-actions">
                      <CollapsibleTrigger className="experience-details-toggle">
                        {entry.detailLabel}<span className="sr-only"> for {entry.company}</span><span className="disclosure-mark" aria-hidden="true" />
                      </CollapsibleTrigger>
                      {entry.projectId && <a href={"#project-" + entry.projectId + "-title"}>View project <ArrowUpRight size={15} aria-hidden="true" /></a>}
                    </div>
                  </div>
                  {entry.media && renderMedia(entry.media)}
                  <CollapsibleContent className="detail-reveal career-details">
                    <div className="career-detail-body">
                      <p className="detail-technologies">{entry.techStack.join(" · ")}</p>
                      <ul className="experience-bullets">{entry.detailBullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                      {entry.secondaryMedia?.map(renderMedia)}
                    </div>
                  </CollapsibleContent>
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
