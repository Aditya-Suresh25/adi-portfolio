export type PortfolioSection = "hero" | "about" | "skills" | "projects" | "journey" | "contact" | "footer";

export type GitHubRepository = {
  id: number; name: string; description: string | null; language: string | null;
  topics: string[]; html_url: string; homepage: string | null; fork: boolean;
  archived: boolean; size: number; pushed_at: string;
};

export type ProjectCuration = {
  repoId: number; repoName: string; featured: boolean; featuredOrder: number | null;
  hidden: boolean; summaryOverride: string | null; imageOverride: string | null;
  category: string | null; demoUrl: string | null; updatedAt?: Date;
};

export type PortfolioProject = {
  id: number; name: string; summary: string; language: string | null;
  topics: string[]; repositoryUrl: string; pushedAt: string; imageUrl: string | null;
  demoUrl: string | null; category: string | null; featured: boolean;
  featuredOrder: number | null;
};
