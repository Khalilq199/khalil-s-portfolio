import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Maximize2 } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import SectionHeading from "@/components/SectionHeading";
import ProjectMediaDialog from "@/components/ProjectMediaDialog";
import { projects, type FeaturedProject, type ProjectMedia } from "@/data/projects";
import "@/projects.css";

interface MediaFigureProps {
  media: ProjectMedia;
  onOpen: (media: ProjectMedia, trigger: HTMLButtonElement) => void;
}

function MediaFigure({ media, onOpen }: MediaFigureProps) {
  return (
    <figure className="selected-work-figure">
      <button
        type="button"
        className="selected-work-media-button"
        aria-label={`Enlarge image: ${media.caption}`}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(media, event.currentTarget)}
      >
        <span className="work-image"><img src={media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" decoding="async" /></span>
        <span className="work-caption"><span>{media.caption}</span><Maximize2 size={14} strokeWidth={1.5} aria-hidden="true" /></span>
      </button>
    </figure>
  );
}

export default function ProjectsSection() {
  const [gallery, setGallery] = useState<{ images: ProjectMedia[]; index: number } | null>(null);
  const mediaTrigger = useRef<HTMLButtonElement | null>(null);

  const openMedia = (project: FeaturedProject, media: ProjectMedia, trigger: HTMLButtonElement) => {
    mediaTrigger.current = trigger;
    const images = [project.primaryMedia, ...(project.companionMedia ? [project.companionMedia] : []), ...project.secondaryMedia];
    setGallery({ images, index: images.indexOf(media) });
  };
  return (
    <section id="projects" className="selected-work" aria-labelledby="projects-heading">
      <div className="work-masthead">
        <SectionHeading id="projects-heading" number="03" title="Selected Work" className="selected-work-heading" />
        <nav className="work-index" aria-label="Featured projects">
          {projects.map(project => <a key={project.id} href={`#project-${project.id}-title`}>
            {project.shortTitle ?? project.title}<ArrowDown size={14} aria-hidden="true" />
          </a>)}
        </nav>
      </div>
      {projects.map(project => (
        <Collapsible key={project.id} asChild>
          <article className={`selected-work-project selected-work-${project.layout}`} aria-labelledby={`project-${project.id}-title`}>
            {project.companionMedia && <h3 id={`project-${project.id}-title`} className="selected-work-title">{project.title}</h3>}
            <div className="selected-work-composition">
              <div className="selected-work-summary">
                {!project.companionMedia && <h3 id={`project-${project.id}-title`} className="selected-work-title">{project.title}</h3>}
                {project.summaryBullets.map(sentence => <p className="project-intro" key={sentence}>{sentence}</p>)}
                <div className="selected-work-links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  ))}
                  {project.relatedExperienceAnchor && (
                    <a href={`#${project.relatedExperienceAnchor}`}>Related experience<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
                  )}
                </div>
                {project.results && (
                  <div className="selected-work-evaluation">
                    <p>Held-out accuracy · urban/non-urban KMeans baseline</p>
                    <dl>{project.results.map((result) => (
                      <div key={result.region}><dt>{result.region}</dt><dd>{result.accuracy}
                      </dd></div>
                    ))}</dl>
                  </div>
                )}
                <CollapsibleTrigger className="selected-work-disclosure" aria-label={`${project.detailLabel} for ${project.title}`}>
                  {project.detailLabel}<span className="disclosure-mark" aria-hidden="true" />
                </CollapsibleTrigger>
              </div>
              <div className="selected-work-media">
                <MediaFigure media={project.primaryMedia} onOpen={(media, trigger) => openMedia(project, media, trigger)} />
              </div>
              {project.companionMedia && (
                <div className="selected-work-pipeline">
                  <MediaFigure media={project.companionMedia} onOpen={(media, trigger) => openMedia(project, media, trigger)} />
                </div>
              )}
            </div>
            <CollapsibleContent className="detail-reveal">
              <div className="selected-work-details">
                <div className="selected-work-detail-copy">
                  <p className="selected-work-technologies">{project.technologies.join(" · ")}</p>
                  {project.detailGroups.map((group) => (
                    <div key={group.title}>
                      <h4>{group.title}</h4>
                      <ul className="selected-work-bullets">{group.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <div className="selected-work-detail-media">{project.secondaryMedia.map((media) => <MediaFigure key={media.src} media={media} onOpen={(media, trigger) => openMedia(project, media, trigger)} />)}</div>
              </div>
            </CollapsibleContent>
          </article>
        </Collapsible>
      ))}
      <ProjectMediaDialog
        media={gallery ? gallery.images[gallery.index] : null}
        pagination={gallery && gallery.images.length > 1 ? {
          index: gallery.index,
          count: gallery.images.length,
          step: delta => setGallery(current => current && ({
            ...current, index: (current.index + delta + current.images.length) % current.images.length,
          })),
        } : undefined}
        onClose={() => setGallery(null)}
        returnFocus={mediaTrigger}
      />
    </section>
  );
}
