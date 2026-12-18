import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/projects/project-card";
import type { PortfolioProject } from "@/types/portfolio";

const project: PortfolioProject = {
  id: 1, name: "stocksage", summary: "Real GitHub description.", language: "TypeScript", topics: [],
  repositoryUrl: "https://github.com/Aditya-Suresh25/stocksage", pushedAt: "2026-11-29T14:36:12Z",
  imageUrl: null, demoUrl: null, category: null, featured: true, featuredOrder: 1,
};

describe("ProjectCard", () => {
  it("renders repository metadata and links without inventing a demo", () => {
    render(<ProjectCard project={project} />);
    expect(screen.getByRole("heading", { name: "StockSage" })).toBeInTheDocument();
    expect(screen.getByText("Real GitHub description.")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view repository/i })).toHaveAttribute("href", project.repositoryUrl);
    expect(screen.queryByRole("link", { name: /live demo/i })).not.toBeInTheDocument();
  });
});
