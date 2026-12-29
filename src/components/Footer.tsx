import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const backToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    document.querySelector<HTMLAnchorElement>(".phase-header .phase-wordmark")?.focus({ preventScroll: true });
  };

  return (
    <footer className="portfolio-footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <button type="button" className="footer-back-top" onClick={backToTop}>
        Back to Top<ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </footer>
  );
}
