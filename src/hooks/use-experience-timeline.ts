import { useEffect, useRef } from "react";

/** Decorative progress only: every entry and disclosure works without it. */
export function useExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const entries = Array.from(timeline.querySelectorAll<HTMLElement>("[data-experience-entry]"));
    const nodes = Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-node]"));
    if (!nodes.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    let needsMeasure = true;
    let centers: number[] = [];
    let previousActive: number | undefined;
    let previousProgress: number | undefined;
    let timelineHeight = 0;

    const updateProgress = () => {
      frame = 0;
      const top = timeline.getBoundingClientRect().top;
      if (needsMeasure) {
        timelineHeight = timeline.offsetHeight;
        centers = nodes.map(node => {
          const rect = node.getBoundingClientRect();
          return rect.top - top + rect.height / 2;
        });
        timeline.style.setProperty("--rail-top", centers[0] + "px");
        timeline.style.setProperty("--rail-height", centers[centers.length - 1] - centers[0] + "px");
        needsMeasure = false;
      }
      const readingLine = Math.max(120, window.innerHeight * .42) - top;
      const length = centers[centers.length - 1] - centers[0];
      const progress = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (readingLine - centers[0]) / Math.max(1, length)));
      if (progress !== previousProgress) {
        timeline.style.setProperty("--rail-progress", String(progress));
        previousProgress = progress;
      }
      const reached = centers.filter(center => center <= readingLine).length - 1;
      const active = readingLine > timelineHeight ? entries.length : reached;
      if (active !== previousActive) {
        entries.forEach((entry, index) => {
          entry.dataset.reached = String(reducedMotion.matches || index <= active);
          entry.dataset.active = String(!reducedMotion.matches && index === active);
        });
        previousActive = active;
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    const measure = () => {
      needsMeasure = true;
      scheduleUpdate();
    };

    const configureMotion = () => {
      previousActive = undefined;
      scheduleUpdate();
    };

    configureMotion();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure);
    reducedMotion.addEventListener("change", configureMotion);
    // Disclosure transitions and responsive text reflow also change the node positions.
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(timeline);
    entries.forEach(entry => resizeObserver.observe(entry));

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      reducedMotion.removeEventListener("change", configureMotion);
      resizeObserver.disconnect();
    };
  }, []);

  return timelineRef;
}
