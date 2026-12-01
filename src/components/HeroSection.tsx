import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import EmailCopyButton from "./EmailCopyButton";
import HeroVisual from "./HeroVisual";

export default function HeroSection() {
  const openResume = () => window.dispatchEvent(new Event("openResumePreview"));

  return (
    <section id="home" className="phase-hero" aria-labelledby="hero-title">
      <div className="phase-hero-copy">
        <h1 id="hero-title">Khalil<br />Ahmad Qamar</h1>
        <p className="phase-hero-summary">{profile.summary}</p>
        <p className="hero-work-example">
          At <a href="#experience-palitronica">Palitronica</a>, I fixed an inference bug that could drop anomaly scores when signal data was split and recombined.
        </p>
        <p className="phase-hero-education"><strong>{profile.university}</strong><br />{profile.degree} Co-op</p>
        <p className="hero-credential">Artificial Intelligence Minor · Expected June 2028</p>
        <div className="phase-hero-actions">
          <button type="button" aria-haspopup="dialog" className="hero-action hero-action-primary" onClick={openResume}>View Resume <ArrowRight size={16} aria-hidden="true" /></button>
          <a className="hero-action" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="hero-action" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <EmailCopyButton />
        </div>
      </div>
      <div className="phase-hero-art"><HeroVisual /></div>
      <nav className="hero-explore" aria-label="Explore the portfolio">
        <a href="#experience">Experience <ArrowDown size={20} aria-hidden="true" /></a>
        <a href="#projects">Selected Work <ArrowDown size={20} aria-hidden="true" /></a>
      </nav>
    </section>
  );
}
