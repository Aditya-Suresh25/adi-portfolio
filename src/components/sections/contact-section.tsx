import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { EmailCopyButton } from "@/components/sections/email-copy-button";
import { siteConfig } from "@/lib/site-config";
import type { ReactNode } from "react";

export function ContactSection({ mascot }: { mascot?: ReactNode }) {
  const email = siteConfig.links.email.replace(/^mailto:/, "");
  return (
    <section id="contact" data-mascot-section="contact" className="contact-section section-anchor">
      <div className="page-width contact-inner">
        <div className="contact-copy">
          <div className="mascot-heading-row contact-heading-row">
            <SectionHeading eyebrow="Say hello" title="Get in touch"><p>Reach Aditya through email or a professional profile.</p></SectionHeading>
            {mascot}
          </div>
          <p className="contact-footnote"><MapPin size={14} aria-hidden="true" /> Contact details supplied by the owner</p>
        </div>
        <div className="contact-card surface-card" data-reveal="right">
          <div className="contact-email"><Mail size={19} aria-hidden="true" /><a href={siteConfig.links.email}>{email}</a><EmailCopyButton email={email} /></div>
          <div className="contact-links"><a href={siteConfig.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a><a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
      </div>
    </section>
  );
}
