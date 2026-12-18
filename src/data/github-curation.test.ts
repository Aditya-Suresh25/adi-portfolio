import { describe, expect, it } from "vitest";
import { curateRepositories, isEligibleRepository } from "@/data/github-curation";
import type { GitHubRepository, ProjectCuration } from "@/types/portfolio";

function repo(overrides: Partial<GitHubRepository> = {}): GitHubRepository {
  return {
    id: 1, name: "a-project", description: "A sufficiently detailed repository description.", language: "TypeScript",
    topics: [], html_url: "https://github.com/owner/a-project", homepage: null, fork: false, archived: false,
    size: 30, pushed_at: "2026-01-01T00:00:00Z", ...overrides,
  };
}

function curation(overrides: Partial<ProjectCuration> = {}): ProjectCuration {
  return { repoId: 1, repoName: "a-project", featured: false, featuredOrder: null, hidden: false, summaryOverride: null, imageOverride: null, category: null, demoUrl: null, ...overrides };
}

describe("GitHub repository eligibility", () => {
  it("requires an original, active, nonempty repository with a useful description", () => {
    expect(isEligibleRepository(repo())).toBe(true);
    expect(isEligibleRepository(repo({ fork: true }))).toBe(false);
    expect(isEligibleRepository(repo({ archived: true }))).toBe(false);
    expect(isEligibleRepository(repo({ size: 0 }))).toBe(false);
    expect(isEligibleRepository(repo({ description: "short" }))).toBe(false);
    expect(isEligibleRepository(repo({ description: null }))).toBe(false);
  });

  it("excludes known practice repositories and lets explicit feature override defaults", () => {
    const practice = repo({ name: "jenkins-demo" });
    expect(isEligibleRepository(practice)).toBe(false);
    expect(isEligibleRepository(practice, curation({ featured: true }))).toBe(true);
    expect(isEligibleRepository(repo({ fork: true }), curation({ featured: true }))).toBe(true);
  });

  it("lets hidden always win and accepts owner summary overrides", () => {
    expect(isEligibleRepository(repo(), curation({ featured: true, hidden: true }))).toBe(false);
    expect(isEligibleRepository(repo({ description: null }), curation({ summaryOverride: "A verified owner-written project summary." }))).toBe(true);
  });
});

describe("project curation ordering", () => {
  it("features Aditya's requested GitHub projects without replacing GitHub metadata", () => {
    const selected = repo({ id: 18, name: "stocksage", description: null, pushed_at: "2026-06-01T00:00:00Z" });
    const [project] = curateRepositories([selected], []);
    expect(project).toMatchObject({
      id: selected.id,
      name: selected.name,
      summary: "",
      repositoryUrl: selected.html_url,
      featured: true,
      featuredOrder: 1,
    });
  });

  it("orders featured items by order, then other items by pushed_at", () => {
    const projects = curateRepositories([
      repo({ id: 1, name: "older-feature", pushed_at: "2025-01-01T00:00:00Z" }),
      repo({ id: 2, name: "new-feature", pushed_at: "2026-01-01T00:00:00Z" }),
      repo({ id: 3, name: "old", pushed_at: "2025-01-01T00:00:00Z" }),
      repo({ id: 4, name: "new", pushed_at: "2026-01-01T00:00:00Z" }),
    ], [
      curation({ repoId: 1, repoName: "older-feature", featured: true, featuredOrder: 2 }),
      curation({ repoId: 2, repoName: "new-feature", featured: true, featuredOrder: 1 }),
    ]);
    expect(projects.map((project) => project.name)).toEqual(["new-feature", "older-feature", "new", "old"]);
  });

  it("does not show hidden records and keeps GitHub as the source of truth", () => {
    const projects = curateRepositories([repo()], [curation({ hidden: true })]);
    expect(projects).toEqual([]);
  });
});
