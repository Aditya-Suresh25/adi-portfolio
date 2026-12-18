import { Code2, Cpu, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { skills } from "@/data/skills";
import { siteContent } from "@/data/site-content";
import type { CSSProperties, ReactNode } from "react";

const categoryIcons = [Code2, Cpu, Wrench];

export function SkillsSection({ mascot }: { mascot?: ReactNode }) {
  return (
    <section id="skills" data-mascot-section="skills" className="content-section section-muted section-anchor">
      <div className="page-width">
        <div className="mascot-heading-row">
          <SectionHeading eyebrow="Toolkit" title="Skills & tools">{siteContent.skillsIntro ? <p>{siteContent.skillsIntro}</p> : undefined}</SectionHeading>
          {mascot}
        </div>
        {skills.length ? (
          <div className="skills-grid">{skills.map((group, index) => { const Icon = categoryIcons[index % categoryIcons.length]; return <article key={group.category} className="skill-card surface-card" data-reveal="up" style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}><Icon size={19} aria-hidden="true" /><h3>{group.category}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>; })}</div>
        ) : (
          <div className="pending-card surface-card" data-reveal="up"><span className="pending-icon"><Code2 size={20} aria-hidden="true" /></span><p>Skills list coming soon</p><span>Only confirmed tools and experience belong here.</span></div>
        )}
      </div>
    </section>
  );
}
