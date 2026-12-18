import { GitHubRepositoriesSchema } from "@/lib/github/schema";
import type { GitHubRepository } from "@/types/portfolio";

export type GitHubFailureKind = "rate-limit" | "network" | "invalid-response" | "http" | "curation";
export type GitHubResult =
  | { ok: true; repositories: GitHubRepository[] }
  | { ok: false; kind: GitHubFailureKind; message: string };

const pageSize = 100;
export async function fetchRepositories(username: string): Promise<GitHubResult> {
  const repositories: GitHubRepository[] = [];
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };

  try {
    for (let page = 1; ; page += 1) {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${pageSize}&page=${page}&type=owner`, {
        headers,
        next: { revalidate: 3600, tags: ["github"] },
        signal: AbortSignal.timeout(12_000),
      });

      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          const reset = response.headers.get("x-ratelimit-reset");
          return { ok: false, kind: "rate-limit", message: reset ? `GitHub rate limit reached. Try again after ${reset}.` : "GitHub rate limit reached." };
        }
        return { ok: false, kind: "http", message: `GitHub returned ${response.status}.` };
      }

      const json: unknown = await response.json();
      const parsed = GitHubRepositoriesSchema.safeParse(json);
      if (!parsed.success) return { ok: false, kind: "invalid-response", message: "GitHub returned repository data in an unexpected format." };
      repositories.push(...parsed.data);
      if (parsed.data.length < pageSize) break;
    }
    return { ok: true, repositories };
  } catch {
    return { ok: false, kind: "network", message: "GitHub could not be reached right now." };
  }
}
