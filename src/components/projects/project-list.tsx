"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import type { PortfolioProject } from "@/types/portfolio";

const INITIAL_PROJECT_COUNT = 4;

export function ProjectList({ projects }: { projects: PortfolioProject[] }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            revealDelay={Math.min(index, 5) * 80}
            hidden={!showAll && index >= INITIAL_PROJECT_COUNT}
          />
        ))}
      </div>
      {projects.length > INITIAL_PROJECT_COUNT ? (
        <button className="projects-toggle" type="button" aria-expanded={showAll} onClick={() => setShowAll((current) => !current)}>
          {showAll ? "Show fewer" : "View all projects"}
          <span>{showAll ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}</span>
        </button>
      ) : null}
    </>
  );
}
