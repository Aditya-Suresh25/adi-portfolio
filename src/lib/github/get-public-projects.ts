import { curateRepositories } from "@/data/github-curation";
import { listCurations } from "@/lib/db/curations";
import { isDatabaseConfigured } from "@/lib/db";
import { fetchRepositories, type GitHubResult } from "@/lib/github/client";
import { siteConfig } from "@/lib/site-config";
import type { PortfolioProject } from "@/types/portfolio";

export async function getPublicProjects(): Promise<{ result: GitHubResult; projects: PortfolioProject[] }> {
  const result = await fetchRepositories(siteConfig.githubUsername);
  if (!result.ok) return { result, projects: [] };

  try {
    const curations = isDatabaseConfigured() ? await listCurations() : [];
    return { result, projects: curateRepositories(result.repositories, curations) };
  } catch {
    return {
      result: { ok: false, kind: "curation", message: "Project curation is temporarily unavailable." },
      projects: [],
    };
  }
}
