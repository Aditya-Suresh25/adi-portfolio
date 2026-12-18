import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProjectList } from "@/components/projects/project-list";
import type { GitHubResult } from "@/lib/github/client";
import type { PortfolioProject } from "@/types/portfolio";
import { siteConfig } from "@/lib/site-config";
import type { ReactNode } from "react";

export function ProjectsSection({ result, projects, mascot }: { result: GitHubResult; projects: PortfolioProject[]; mascot?: ReactNode }) {
  return (
    <section id="projects" data-mascot-section="projects" className="content-section section-anchor page-width">
      <div className="mascot-heading-row">
        <SectionHeading eyebrow="Selected work" title="Projects"><p>Public repositories discovered from GitHub.</p></SectionHeading>
        {mascot}
      </div>
      {!result.ok ? (
        <div className="project-message surface-card" role="status"><FolderGit2 size={24} aria-hidden="true" /><h3>Projects are temporarily unavailable</h3><p>{result.message}</p><a href={siteConfig.links.github} target="_blank" rel="noreferrer">Browse GitHub instead <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      ) : projects.length === 0 ? (
        <div className="project-message surface-card" role="status"><FolderGit2 size={24} aria-hidden="true" /><h3>No projects to show yet</h3><p>Projects will appear here when eligible public repositories are available.</p><a href={siteConfig.links.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      ) : (
        <ProjectList projects={projects} />
      )}
      <p className="projects-source">Live project data comes from <a href={siteConfig.links.github} target="_blank" rel="noreferrer">Aditya’s public GitHub repositories</a>.</p>
    </section>
  );
}
