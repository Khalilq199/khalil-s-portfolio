import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ResumeSection from "@/components/ResumeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="phase-site min-h-screen bg-background">
      <a className="portfolio-skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <div className="portfolio-closing">
          <ContactSection />
          <ResumeSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
