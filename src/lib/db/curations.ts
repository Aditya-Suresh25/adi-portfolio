import { asc, eq } from "drizzle-orm";
import { projectCurations } from "../../../drizzle/schema";
import { getDatabase } from "@/lib/db";
import type { ProjectCuration } from "@/types/portfolio";

export async function listCurations(): Promise<ProjectCuration[]> {
  const rows = await getDatabase().select().from(projectCurations).orderBy(asc(projectCurations.repoName));
  return rows.map((row) => ({
    repoId: row.repoId, repoName: row.repoName, featured: row.featured, featuredOrder: row.featuredOrder,
    hidden: row.hidden, summaryOverride: row.summaryOverride, imageOverride: row.imageOverride,
    category: row.category, demoUrl: row.demoUrl, updatedAt: row.updatedAt,
  }));
}

export async function getCuration(repoId: number): Promise<ProjectCuration | null> {
  const rows = await getDatabase().select().from(projectCurations).where(eq(projectCurations.repoId, repoId)).limit(1);
  const row = rows[0];
  return row ? {
    repoId: row.repoId, repoName: row.repoName, featured: row.featured, featuredOrder: row.featuredOrder,
    hidden: row.hidden, summaryOverride: row.summaryOverride, imageOverride: row.imageOverride,
    category: row.category, demoUrl: row.demoUrl, updatedAt: row.updatedAt,
  } : null;
}
