import { SectionHeading } from "@/components/sections/section-heading";
import { siteContent } from "@/data/site-content";
import type { ReactNode } from "react";

export function AboutSection({ mascot }: { mascot?: ReactNode }) {
  return (
    <section id="about" data-mascot-section="about" className="content-section section-anchor page-width">
      <div className="mascot-heading-row">
        <SectionHeading eyebrow="A little context" title="About">{siteContent.about ? <p>{siteContent.about}</p> : undefined}</SectionHeading>
        {mascot}
      </div>
      <div className="about-note surface-card" data-reveal="up"><span className="note-index">01</span><div><p className="card-kicker">From Aditya’s GitHub profile</p><p>Full Stack Web Developer · AI Enthusiast · Gamer by Passion</p></div><span className="note-line" aria-hidden="true" /></div>
    </section>
  );
}
