"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { projectCurations } from "../../../../drizzle/schema";
import { requireAdmin } from "@/lib/auth/authorization";
import { consumeRequestLimit } from "@/lib/auth/rate-limit";
import { getDatabase } from "@/lib/db";
import { fetchRepositories } from "@/lib/github/client";
import { CurationInputSchema } from "@/lib/validation/curation";
import { siteConfig } from "@/lib/site-config";

async function prepareMutation() {
  const session = await requireAdmin();
  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-vercel-forwarded-for") ?? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const allowed = await consumeRequestLimit("admin-write", ip, 60, 60_000);
  if (!allowed) redirect("/admin/projects?error=rate-limit");
  return session.user.id;
}

async function verifyRepository(repoId: number) {
  const result = await fetchRepositories(siteConfig.githubUsername);
  if (!result.ok || !result.repositories.some((repository) => repository.id === repoId)) {
    redirect("/admin/projects?error=repository-unavailable");
  }
  return result.repositories.find((repository) => repository.id === repoId)!;
}

function inputFromForm(formData: FormData) {
  const orderValue = String(formData.get("featuredOrder") ?? "").trim();
  return CurationInputSchema.safeParse({
    repoId: String(formData.get("repoId") ?? ""),
    featured: formData.get("featured") === "on",
    featuredOrder: orderValue ? Number(orderValue) : null,
    hidden: formData.get("hidden") === "on",
    summaryOverride: String(formData.get("summaryOverride") ?? ""),
    imageOverride: String(formData.get("imageOverride") ?? ""),
    category: String(formData.get("category") ?? ""),
    demoUrl: String(formData.get("demoUrl") ?? ""),
  });
}

export async function saveCuration(formData: FormData): Promise<void> {
  const updatedBy = await prepareMutation();
  const parsed = inputFromForm(formData);
  if (!parsed.success) redirect("/admin/projects?error=invalid");
  const repository = await verifyRepository(parsed.data.repoId);
  const data = parsed.data;

  await getDatabase().insert(projectCurations).values({
    repoId: repository.id, repoName: repository.name, featured: data.featured, featuredOrder: data.featuredOrder,
    hidden: data.hidden, summaryOverride: data.summaryOverride, imageOverride: data.imageOverride,
    category: data.category, demoUrl: data.demoUrl, updatedAt: new Date(), updatedBy,
  }).onConflictDoUpdate({
    target: projectCurations.repoId,
    set: {
      repoName: repository.name, featured: data.featured, featuredOrder: data.featuredOrder, hidden: data.hidden,
      summaryOverride: data.summaryOverride, imageOverride: data.imageOverride, category: data.category,
      demoUrl: data.demoUrl, updatedAt: new Date(), updatedBy,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/projects");
  redirect("/admin/projects?saved=1");
}

export async function removeCuration(formData: FormData): Promise<void> {
  await prepareMutation();
  const repoId = Number(formData.get("repoId"));
  if (!Number.isInteger(repoId) || repoId <= 0) redirect("/admin/projects?error=invalid");
  await getDatabase().delete(projectCurations).where(eq(projectCurations.repoId, repoId));
  revalidatePath("/");
  revalidatePath("/admin/projects");
  redirect("/admin/projects?removed=1");
}
