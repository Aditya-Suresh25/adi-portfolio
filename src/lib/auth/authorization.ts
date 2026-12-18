import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { isAdminGitHubId, isAuthConfigured } from "@/lib/auth/config";

export async function requireAdmin() {
  if (!isAuthConfigured()) redirect("/admin/login?error=not-configured");
  const session = await auth();
  if (!session || !isAdminGitHubId(session.user.id)) redirect("/admin/login?error=unauthorized");
  return session;
}
