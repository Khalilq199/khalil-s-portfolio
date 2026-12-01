import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, Download, X } from "lucide-react";
import { Dialog, DialogClose, DialogDescription, DialogPortal, DialogTitle } from "@/components/ui/dialog";

export default function ResumeSection() {
  const [open, setOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openPreview = (trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setOpen(true);
  };

  useEffect(() => {
    const handleOpen = () => {
      // Preserve the hero's existing event contract, including pointer focus return.
      const heroTrigger = document.querySelector<HTMLButtonElement>(".phase-hero-actions .hero-action-primary");
      const focused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      triggerRef.current = heroTrigger ?? focused;
      setOpen(true);
    };
    window.addEventListener("openResumePreview", handleOpen);
    return () => window.removeEventListener("openResumePreview", handleOpen);
  }, []);

  return (
    <section id="resume" className="closing-section resume-section" aria-labelledby="resume-heading">
      <div className="resume-layout">
        <div className="resume-copy">
          <h2 id="resume-heading">Resume</h2>
          <div className="resume-actions">
            <button type="button" className="closing-action closing-action-primary" aria-haspopup="dialog"
              onClick={(event) => openPreview(event.currentTarget)}>
              View Resume<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <a className="closing-action" href="/resume.pdf" download>
              Download PDF<Download size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <button type="button" className="resume-document" aria-label="View full resume preview" aria-haspopup="dialog"
          onClick={(event) => openPreview(event.currentTarget)}>
          <span className="resume-document-page">
            {imageFailed ? <span className="resume-image-error">Preview unavailable. Download the PDF for the full resume.</span> : (
              <img src="/resume.jpg" alt="Khalil Ahmad Qamar's resume" width={2125} height={2750}
                loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
            )}
          </span>
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogPortal>
          <DialogPrimitive.Overlay className="resume-preview-backdrop" />
          <DialogPrimitive.Content className="resume-preview-dialog" onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRef.current?.focus({ preventScroll: true });
          }}>
            <div className="resume-preview-toolbar">
              <DialogTitle>Resume</DialogTitle>
              <a className="closing-action resume-preview-download" href="/resume.pdf" download>
                Download PDF<Download size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <DialogClose className="resume-preview-close" aria-label="Close resume preview">
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </DialogClose>
            </div>
            <DialogDescription className="sr-only">
              Full-page resume for Khalil Ahmad Qamar. Download PDF is available above. Press Escape or use Close resume preview to return to the website.
            </DialogDescription>
            <div className="resume-preview-page">
              {imageFailed ? <p className="resume-image-error" role="status">Preview unavailable. Use Download PDF to read the full resume.</p> : (
                <img src="/resume.jpg" alt="Full resume for Khalil Ahmad Qamar" width={2125} height={2750}
                  decoding="async" onError={() => setImageFailed(true)} />
              )}
            </div>
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </section>
  );
}
