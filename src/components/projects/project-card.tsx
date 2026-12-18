import Image from "next/image";
import { ArrowUpRight, CalendarDays, Code2 } from "lucide-react";
import type { CSSProperties } from "react";
import type { PortfolioProject } from "@/types/portfolio";
import { ProjectArtwork } from "@/components/projects/project-artwork";

const projectTitles: Record<string, string> = {
  stocksage: "StockSage",
  "streamcarnia-desktop": "StreamCarina Desktop",
  "aurella-store": "Aurella Store",
  "resumegenius-ai": "Resume Genius AI",
  "mindease-next-app": "MindEase Next App",
  "vid-scripter-ai": "Vid-Scripter AI",
  blogstack: "BlogStack",
};

export function ProjectCard({ project, revealDelay = 0, hidden = false }: { project: PortfolioProject; revealDelay?: number; hidden?: boolean }) {
  const title = projectTitles[project.name.toLowerCase()] ?? project.name;
  return (
    <article hidden={hidden} className="project-card surface-card" data-project-card={title} data-reveal="up" style={{ "--reveal-delay": `${revealDelay}ms` } as CSSProperties}>
      <div className="project-visual">
        {project.imageUrl ? <Image src={project.imageUrl} alt={`Preview of ${title}`} fill sizes="(max-width: 700px) 100vw, 50vw" className="project-image" /> : <ProjectArtwork name={title} />}
        {project.featured ? <span className="featured-label">Featured</span> : null}
      </div>
      <div className="project-content">
        <div className="project-title-row"><h3>{title}</h3><span className="project-date"><CalendarDays size={13} aria-hidden="true" />{new Date(project.pushedAt).toLocaleDateString("en", { year: "numeric", month: "short" })}</span></div>
        <p>{project.summary || "Description not provided on GitHub."}</p>
        <div className="project-meta">
          {project.language ? <span><Code2 size={14} aria-hidden="true" />{project.language}</span> : null}
          {project.topics.slice(0, 3).map((topic) => <span key={topic} className="topic-pill">{topic}</span>)}
          {project.category ? <span className="topic-pill">{project.category}</span> : null}
        </div>
        <div className="project-links">
          <a href={project.repositoryUrl} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15} aria-hidden="true" /></a>
          {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
        </div>
      </div>
    </article>
  );
}
