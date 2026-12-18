import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsSection } from "@/components/sections/projects-section";

describe("ProjectsSection states", () => {
  it("renders a genuine empty state", () => {
    render(<ProjectsSection result={{ ok: true, repositories: [] }} projects={[]} />);
    expect(screen.getByRole("heading", { name: "No projects to show yet" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /visit github/i })).toHaveAttribute("href", "https://github.com/Aditya-Suresh25");
  });

  it("renders a non-disruptive failure state", () => {
    render(<ProjectsSection result={{ ok: false, kind: "network", message: "GitHub could not be reached right now." }} projects={[]} />);
    expect(screen.getByRole("heading", { name: "Projects are temporarily unavailable" })).toBeInTheDocument();
    expect(screen.getByText(/could not be reached/i)).toBeInTheDocument();
  });
});
