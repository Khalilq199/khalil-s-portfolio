import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Expand, Pause, Play } from "lucide-react";
import type { PortfolioMedia } from "@/types/media";

interface ExperienceMediaPreviewProps {
  media: PortfolioMedia;
  viewerOpen: boolean;
  onOpen: (media: PortfolioMedia, trigger: HTMLButtonElement) => void;
}

export default function ExperienceMediaPreview({ media, viewerOpen, onOpen }: ExperienceMediaPreviewProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const isVideo = media.kind === "video";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      setStarted(false);
    };
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const visual = buttonRef.current?.querySelector(".experience-media-visual");
    if (!isVideo || !visual) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      setHasEntered(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      setVisible(inView);
      if (inView) setHasEntered(true);
    }, { threshold: [0, 0.15] });
    observer.observe(visual);
    return () => observer.disconnect();
  }, [isVideo]);

  const shouldPlay = visible && !paused && !viewerOpen && !blocked && !reducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let active = true;
    const update = () => {
      if (shouldPlay && !document.hidden) {
        video.muted = true;
        void video.play().catch(error => {
          if (active && !document.hidden && error.name !== "AbortError") {
            setBlocked(true);
            setStarted(false);
          }
        });
      } else {
        video.pause();
      }
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, [hasEntered, shouldPlay, failed, reducedMotion]);

  const open = (event: MouseEvent<HTMLButtonElement>) => onOpen(media, event.currentTarget);

  return (
    <>
      <button ref={buttonRef} type="button" className="experience-media-preview" data-kind={isVideo ? "video" : "image"}
        aria-label={`${isVideo ? "View animation" : "Expand image"}: ${media.caption}`} aria-haspopup="dialog" onClick={open}>
        <span className="experience-media-visual" style={{ aspectRatio: `${media.width} / ${media.height}` }}>
          <img src={isVideo ? media.poster : media.previewSrc ?? media.src} alt={media.alt}
            width={media.width} height={media.height} loading="lazy" decoding="async" />
          {media.kind === "video" && hasEntered && !reducedMotion && !failed && (
            <video ref={videoRef} src={media.previewSrc} poster={media.poster} width={media.width} height={media.height}
              data-started={started} autoPlay={shouldPlay} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" disablePictureInPicture
              onPlaying={() => setStarted(true)} onError={() => setFailed(true)} />
          )}
        </span>
        <span className="experience-media-footer">
          {media.caption}
          <Expand size={16} aria-hidden="true" />
        </span>
      </button>
      {isVideo && !reducedMotion && !failed && (
        <button type="button" className="preview-toggle"
          aria-label={paused || blocked ? "Play ultrasound preview" : "Pause ultrasound preview"}
          onClick={() => {
            setBlocked(false);
            setPaused(!paused && !blocked);
          }}>
          {paused || blocked ? <Play size={28} aria-hidden="true" /> : <Pause size={28} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
