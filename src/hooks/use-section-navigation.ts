import { useLayoutEffect, useState } from "react";
import { navigation } from "@/data/profile";

export function useSectionNavigation() {
  const [current, setCurrent] = useState("");

  useLayoutEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector<HTMLElement>(href));
    const contact = document.getElementById("contact");
    const resume = document.getElementById("resume");
    if (!contact || !resume) return;
    const lastChapter = document.querySelector<HTMLElement>("[data-project]:last-child .selected-work-title");

    let starts: number[] = [];
    let previous: string | undefined;
    let dirty = true;
    let frame = 0;

    const measure = () => {
      const viewport = document.documentElement.clientHeight;
      const limit = document.documentElement.scrollHeight - viewport;
      const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(resume).scrollMarginTop) || 0;
      const resumeTop = top(resume);
      const contactTop = top(contact);
      const resumeLanding = Math.min(limit, resumeTop - padding - margin);
      // Both native fragment links can otherwise clamp to the very same scrollY.
      // Reserve some real scroll travel for the two parts of the closing spread.
      const interval = Math.min(160, viewport * .2);
      const contactLanding = Math.min(contactTop - padding - margin, resumeLanding - interval);
      contact.style.scrollMarginTop = (contactTop - padding - contactLanding) + "px";
      const readingLine = Math.max(padding + 12, viewport * .32);
      const contactStart = Math.min(contactLanding, contactTop - viewport * .64);
      // On tall screens the last chapter can otherwise land in Contact's scroll range.
      if (lastChapter) {
        lastChapter.style.scrollMarginTop = Math.max(0, top(lastChapter) - padding - contactStart + 32) + "px";
      }
      const resumeStart = Math.max(contactLanding + 1,
        Math.min(resumeTop - readingLine, resumeLanding - interval * .22));

      starts = sections.map(section => {
        if (section === contact) return contactStart;
        if (section === resume) return resumeStart;
        return section ? top(section) - readingLine : Infinity;
      });
      dirty = false;
    };

    function update() {
      frame = 0;
      if (dirty) measure();
      let active = "";
      starts.forEach((start, index) => {
        if (window.scrollY + 1 >= start) active = navigation[index].href;
      });
      if (active !== previous) {
        previous = active;
        setCurrent(active);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function invalidate() {
      dirty = true;
      schedule();
    }

    update();
    // A fresh fragment URL can arrive before React has mounted its target.
    // Allow history traversal to restore its own reading position.
    const initialHash = window.location.hash;
    const initialTarget = document.getElementById(initialHash.slice(1));
    let mounted = true;
    const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (initialTarget && visit?.type !== "back_forward") {
      void document.fonts.ready.then(() => {
        if (!mounted || window.location.hash !== initialHash || document.activeElement !== document.body) return;
        measure();
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const margin = parseFloat(getComputedStyle(initialTarget).scrollMarginTop) || 0;
        const distance = initialTarget.getBoundingClientRect().top - offset - margin;
        const remaining = document.documentElement.scrollHeight - document.documentElement.clientHeight - window.scrollY;
        if (distance < -1 || Math.min(distance, remaining) > 1) {
          initialTarget.scrollIntoView({ behavior: "instant" });
        }
        initialTarget.focus({ preventScroll: true });
      });
    }
    const observer = new ResizeObserver(invalidate);
    observer.observe(document.body);
    sections.forEach(section => { if (section) observer.observe(section); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      contact.style.removeProperty("scroll-margin-top");
      lastChapter?.style.removeProperty("scroll-margin-top");
    };
  }, []);

  return current;
}
