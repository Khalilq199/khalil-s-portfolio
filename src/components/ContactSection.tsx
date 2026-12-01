import { ArrowUpRight, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { contactLinks, profile } from "@/data/profile";

export default function ContactSection() {
  return (
    <section id="contact" className="closing-section contact-section" aria-labelledby="contact-heading">
      <div className="contact-layout">
        <div className="contact-copy">
          <SectionHeading id="contact-heading" number="04" title="Contact" />
          <p className="closing-intro">I’m interested in software engineering, AI systems, and ML engineering opportunities.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span><ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
        <ul className="contact-links">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="contact-link-copy">
                  <span>{link.external ? link.label : profile.phone}</span>
                </span>
                {link.external ? <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" /> : <Phone size={18} strokeWidth={1.5} aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
