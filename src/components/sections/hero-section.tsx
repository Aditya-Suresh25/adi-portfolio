import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { siteContent } from "@/data/site-content";
import type { ReactNode } from "react";

export function HeroSection({ mascot }: { mascot?: ReactNode }) {
  return (
    <section id="home" data-mascot-section="hero" className="hero-section page-width section-anchor">
      <div className="hero-copy" data-reveal="left" data-blur-reveal>
        <p className="eyebrow"><Sparkles size={15} aria-hidden="true" /> Developer · portfolio</p>
        <h1>Hi, I’m <span>{siteConfig.owner}.</span></h1>
        <p className="hero-headline">{siteContent.heroHeadline ?? "Developer building useful software."}</p>
        <p className="hero-intro">{siteContent.heroIntro ?? "A personal portfolio for projects and ways to get in touch."}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore projects <ArrowDown size={16} aria-hidden="true" /></a>
          <a className="button button-quiet" href={siteConfig.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <p className="hero-note"><span className="status-dot" /> Public projects · personal portfolio</p>
      </div>
      <div className="hero-art" data-reveal="right">
        {mascot}
      </div>
    </section>
  );
}
