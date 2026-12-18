import type { GitHubRepository, PortfolioProject, ProjectCuration } from "@/types/portfolio";

export const defaultExcludedRepoNames = new Set([
  "aditya-suresh25",
  "devops-practice",
  "docker-b3",
  "jenkins-demo",
  "my-first-repo",
  "practice-akshay",
  "repo_jenkins",
]);

// A display order for the repositories Aditya explicitly asked to foreground.
// Repository metadata and links still come directly from GitHub.
export const defaultFeaturedRepoOrder = new Map([
  ["stocksage", 1],
  ["streamcarnia-desktop", 2],
  ["aurella-store", 3],
  ["resumegenius-ai", 4],
  ["mindease-next-app", 5],
  ["vid-scripter-ai", 6],
  ["blogstack", 7],
]);

const minimumDescriptionLength = 20;

export function isEligibleRepository(repository: GitHubRepository, curation?: ProjectCuration): boolean {
  if (curation?.hidden) return false;
  if (curation?.featured) return true;
  if (repository.fork || repository.archived || repository.size === 0) return false;
  if (defaultExcludedRepoNames.has(repository.name.toLowerCase())) return false;
  if (defaultFeaturedRepoOrder.has(repository.name.toLowerCase())) return true;
  const description = curation?.summaryOverride?.trim() || repository.description?.trim() || "";
  return description.length >= minimumDescriptionLength;
}

export function curateRepositories(repositories: GitHubRepository[], curations: ProjectCuration[]): PortfolioProject[] {
  const byId = new Map(curations.map((curation) => [curation.repoId, curation]));
  return repositories
    .flatMap((repository) => {
      const curation = byId.get(repository.id);
      if (!isEligibleRepository(repository, curation)) return [];
      const defaultOrder = defaultFeaturedRepoOrder.get(repository.name.toLowerCase());
      return [{
        id: repository.id,
        name: repository.name,
        summary: curation?.summaryOverride?.trim() || repository.description?.trim() || "",
        language: repository.language,
        topics: repository.topics,
        repositoryUrl: repository.html_url,
        pushedAt: repository.pushed_at,
        imageUrl: curation?.imageOverride ?? null,
        demoUrl: curation?.demoUrl ?? null,
        category: curation?.category ?? null,
        featured: curation ? curation.featured : defaultOrder !== undefined,
        featuredOrder: curation?.featuredOrder ?? defaultOrder ?? null,
      }];
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (a.featured && b.featured && a.featuredOrder !== b.featuredOrder) {
        if (a.featuredOrder === null) return 1;
        if (b.featuredOrder === null) return -1;
        return a.featuredOrder - b.featuredOrder;
      }
      return Date.parse(b.pushedAt) - Date.parse(a.pushedAt);
    });
}
