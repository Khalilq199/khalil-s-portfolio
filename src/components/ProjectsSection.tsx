import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Maximize2 } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import TechnologyList from "@/components/TechnologyList";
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

  const [compact, setCompact] = useState(() => window.matchMedia("(width < 640px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(width < 640px)");
    const sync = () => setCompact(query.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(projects[0].id);

  useEffect(() => {
    if (!sectionRef.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const id = (entry.target as HTMLElement).dataset.project;
        if (entry.isIntersecting && id) setActiveId(id);
      }
    }, { rootMargin: "-28% 0px -71% 0px" });
    sectionRef.current.querySelectorAll("[data-project]").forEach(article => observer.observe(article));
    return () => observer.disconnect();
  }, []);

  const openMedia = (project: FeaturedProject, media: ProjectMedia, trigger: HTMLButtonElement) => {
    mediaTrigger.current = trigger;
    const images = [
      project.primaryMedia,
      ...(project.companionMedia ? [project.companionMedia] : []),
      ...project.detailGroups.flatMap(group => group.figure ? [group.figure] : []),
      ...(project.galleryOnly ?? []),
    ];
    setGallery({ images, index: images.indexOf(media) });
  };
  return (
    <section ref={sectionRef} id="projects" className="selected-work" aria-labelledby="projects-heading">
      <div className="work-masthead">
        <SectionHeading id="projects-heading" number="03" title="Selected Work" className="selected-work-heading" />
        <nav className="work-index" aria-label="Featured projects" style={{
          "--chapter-index": projects.findIndex(project => project.id === activeId),
          "--chapter-count": projects.length,
        } as CSSProperties}>
          {projects.map((project, index) => <a key={project.id} aria-current={activeId === project.id ? "location" : undefined} href={`#project-${project.id}-title`}>
            <span className="work-folio" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {project.shortTitle ?? project.title}<ArrowDown size={14} aria-hidden="true" />
          </a>)}
        </nav>
      </div>
      <div className="work-chapters">
        {projects.map(project => (
          <Collapsible key={project.id} asChild>
            <article data-project={project.id} className={`selected-work-project selected-work-${project.layout}`} aria-labelledby={`project-${project.id}-title`}>
              {project.companionMedia && <h3 tabIndex={-1} id={`project-${project.id}-title`} className="selected-work-title">{project.title}</h3>}
              <div className="selected-work-composition">
                <div className="selected-work-summary">
                  {!project.companionMedia && <h3 tabIndex={-1} id={`project-${project.id}-title`} className="selected-work-title">{project.title}</h3>}
                  {project.summaryBullets.map(sentence => <p className="project-intro" key={sentence}>{sentence}</p>)}
                  <div className="selected-work-links">
                    {project.links.map((link) => (
                      <a className={link.demo ? "work-demo" : undefined} key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ))}
                    {project.relatedExperience && (
                      <a href={`#${project.relatedExperience.anchor}`}>{project.relatedExperience.label}<ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" /></a>
                    )}
                  </div>
                  {project.results && (
                    <div className="selected-work-evaluation">
                      <p>Regional held-out classification accuracy</p>
                      <dl>{project.results.map((result) => (
                        <div key={result.region}><dt>{result.region}</dt><dd>{result.accuracy}</dd></div>
                      ))}</dl>
                    </div>
                  )}
                </div>
                <div className="selected-work-media">
                  <MediaFigure media={project.primaryMedia} onOpen={(media, trigger) => openMedia(project, media, trigger)} />
                </div>
                {!compact && project.companionMedia && (
                  <div className="selected-work-pipeline">
                    <MediaFigure media={project.companionMedia} onOpen={(media, trigger) => openMedia(project, media, trigger)} />
                  </div>
                )}
              </div>
              <div className="case-seam">
                <CollapsibleTrigger className="selected-work-disclosure" aria-label={`${project.detailLabel} for ${project.title}`}>
                  {project.detailLabel}<span className="disclosure-mark" aria-hidden="true" />
                </CollapsibleTrigger>
              </div>
              <CollapsibleContent className="detail-reveal">
                <div className="selected-work-details">
                  {project.detailGroups.map(group => (
                    <div className="case-note" key={group.title}>
                      <div>
                        <h4>{group.title}</h4>
                        <p>{group.text}</p>
                      </div>
                      {compact && group.showPipelineOnMobile && project.companionMedia && (
                        <MediaFigure media={project.companionMedia} onOpen={(media, trigger) => openMedia(project, media, trigger)} />
                      )}
                      {group.figure && <MediaFigure media={group.figure} onOpen={(media, trigger) => openMedia(project, media, trigger)} />}
                    </div>
                  ))}
                  <TechnologyList items={project.technologies} />
                </div>
              </CollapsibleContent>
            </article>
          </Collapsible>
        ))}
      </div>
      <ProjectMediaDialog
        media={gallery ? gallery.images[gallery.index] : null}
        pagination={gallery && gallery.images.length > 1 ? {
          index: gallery.index,
          images: gallery.images,
          select: index => setGallery({ ...gallery, index }),
        } : undefined}
        onClose={() => setGallery(null)}
        returnFocus={mediaTrigger}
      />
    </section>
  );
}
