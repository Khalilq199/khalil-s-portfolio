import { useEffect, useRef, useState, type RefObject } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn } from "lucide-react";
import { Dialog, DialogClose, DialogDescription, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import type { PortfolioMedia } from "@/types/media";

interface ProjectMediaDialogProps {
  media: PortfolioMedia | null;
  onClose: () => void;
  returnFocus: RefObject<HTMLButtonElement>;
  returnSection?: string;
  pagination?: { index: number; count: number; step: (delta: number) => void };
}

// Shared Radix infrastructure supplies focus trapping, Escape and scroll locking.
export default function ProjectMediaDialog({ media, onClose, returnFocus, pagination, returnSection = "Selected Work" }: ProjectMediaDialogProps) {
  const [actualSize, setActualSize] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Keep the last frame visible while Radix plays the close animation.
  const lastMedia = useRef(media);
  useEffect(() => { if (media) lastMedia.current = media; }, [media]);
  const displayed = media ?? lastMedia.current;
  const isVideo = displayed?.kind === "video";
  const closeLabel = isVideo ? "Close animation preview" : "Close image preview";

  useEffect(() => {
    const video = videoRef.current;
    return () => { video?.pause(); };
  }, [media]);

  const close = () => {
    videoRef.current?.pause();
    setActualSize(false);
    onClose();
  };

  function changeFigure(delta: number) {
    setActualSize(false);
    pagination?.step(delta);
  }

  return (
    <Dialog open={media !== null} onOpenChange={(open) => { if (!open) close(); }}>
      <DialogPortal>
        <DialogPrimitive.Overlay className="project-media-backdrop" />
        <DialogPrimitive.Content className="project-media-dialog" data-gallery={Boolean(pagination)} onKeyDown={event => {
          if (!pagination || event.altKey || event.ctrlKey || event.metaKey) return;
          if (actualSize && event.target === stageRef.current) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            changeFigure(event.key === "ArrowRight" ? 1 : -1);
          }
        }} onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus.current?.focus({ preventScroll: true });
        }}>
          {displayed && (
            <>
              <div className="project-media-dialog-header">
                <DialogTitle aria-live="polite" aria-atomic="true">{displayed.caption}</DialogTitle>
                <DialogClose className="project-media-close" aria-label={closeLabel}><X size={20} strokeWidth={1.5} aria-hidden="true" /></DialogClose>
              </div>
              <DialogDescription className="sr-only">
                {isVideo ? displayed.alt + ". Video playback controls are available." : "Enlarged image."}
                {` Press Escape or use ${closeLabel} to return to ${returnSection}.`}
              </DialogDescription>
              {displayed.kind === "video" ? (
                <video ref={videoRef} src={displayed.src} poster={displayed.poster} width={displayed.width} height={displayed.height}
                  controls autoPlay muted playsInline preload="metadata" aria-label={displayed.alt} />
              ) : pagination ? (
                <div ref={stageRef} key={displayed.src} className="project-image-stage" data-actual-size={actualSize}
                  tabIndex={actualSize ? 0 : undefined} role="region"
                  aria-label={actualSize ? "Actual size. Scroll or use the arrow keys to inspect the figure." : "Full figure"}>
                  <img src={displayed.src} alt={displayed.alt} width={displayed.width} height={displayed.height} />
                </div>
              ) : (
                <img key={displayed.src} src={displayed.src} alt={displayed.alt} width={displayed.width} height={displayed.height} />
              )}
              <div className="project-media-tools">
                {pagination && (
                  <div role="group" aria-label="Project figures" className="figure-pager">
                    <button type="button" aria-label="Previous figure" onClick={() => changeFigure(-1)}><ArrowLeft size={18} /></button>
                    <span>Figure {pagination.index + 1} of {pagination.count}</span>
                    <button type="button" aria-label="Next figure" onClick={() => changeFigure(1)}><ArrowRight size={18} /></button>
                  </div>
                )}
                <div className="figure-actions">
                  {pagination && <button type="button" className="figure-zoom" aria-pressed={actualSize} onClick={() => {
                    setActualSize(!actualSize);
                    if (!actualSize) requestAnimationFrame(() => stageRef.current?.focus({ preventScroll: true }));
                  }}>
                    <ZoomIn size={16} aria-hidden="true" />Actual size
                  </button>}
                  <a className="project-media-original" href={displayed.src} target="_blank" rel="noopener noreferrer">
                {isVideo ? "Open video" : "Original image"}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
