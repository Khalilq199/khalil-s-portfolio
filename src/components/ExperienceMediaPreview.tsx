import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Expand, Play } from "lucide-react";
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
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const isVideo = media.kind === "video";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isVideo || reducedMotion || !buttonRef.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setHasEntered(true);
    }, { threshold: 0.2 });
    observer.observe(buttonRef.current);
    return () => observer.disconnect();
  }, [isVideo, reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const update = () => {
      if (!video.ended && visible && !viewerOpen && document.visibilityState === "visible") {
        // Browser autoplay restrictions leave the poster visible.
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, [hasEntered, reducedMotion, visible, viewerOpen, failed]);

  const open = (event: MouseEvent<HTMLButtonElement>) => onOpen(media, event.currentTarget);

  return (
    <button ref={buttonRef} type="button" className="experience-media-preview" data-kind={isVideo ? "video" : "image"}
      aria-label={`${isVideo ? "View animation" : "Expand image"}: ${media.caption}`} aria-haspopup="dialog" onClick={open}>
      <span className="experience-media-visual" style={{ aspectRatio: `${media.width} / ${media.height}` }}>
        <img src={isVideo ? media.poster : media.previewSrc ?? media.src} alt={media.alt}
          width={media.width} height={media.height} loading="lazy" decoding="async" />
        {media.kind === "video" && hasEntered && !reducedMotion && !failed && (
          <video ref={videoRef} src={media.previewSrc} poster={media.poster} width={media.width} height={media.height}
            data-playing={playing} muted playsInline preload="none" tabIndex={-1} aria-hidden="true" disablePictureInPicture
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false); }} />
        )}
      </span>
      <span className="experience-media-footer">
        {media.caption}
        {isVideo ? <Play size={16} aria-hidden="true" /> : <Expand size={16} aria-hidden="true" />}
      </span>
    </button>
  );
}
