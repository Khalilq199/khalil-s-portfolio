import { useLayoutEffect, useState } from "react";
import { navigation } from "@/data/profile";

export function useSectionNavigation() {
  const [current, setCurrent] = useState("");

  useLayoutEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector<HTMLElement>(href));
    const contact = document.getElementById("contact");
    const resume = document.getElementById("resume");
    if (!contact || !resume) return;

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
    // Let native history restoration and any scroll by the visitor take priority.
    const initialHash = window.location.hash;
    const initialTarget = document.getElementById(initialHash.slice(1));
    let mounted = true;
    if (initialTarget && window.scrollY === 0) {
      void document.fonts.ready.then(() => {
        if (mounted && window.location.hash === initialHash && window.scrollY === 0) {
          measure();
          initialTarget.scrollIntoView({ behavior: "instant" });
        }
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
    };
  }, []);

  return current;
}
