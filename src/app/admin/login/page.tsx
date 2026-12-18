import { redirect } from "next/navigation";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { auth, signIn } from "@/auth";
import { isAdminGitHubId, isAuthConfigured } from "@/lib/auth/config";
import { isDatabaseConfigured } from "@/lib/db";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const configured = isAuthConfigured() && isDatabaseConfigured();
  if (configured) {
    const session = await auth();
    if (isAdminGitHubId(session?.user?.id)) redirect("/admin/projects");
  }

  return (
    <main className="admin-login-page">
      <Link className="admin-back" href="/">← Back to portfolio</Link>
      <section className="admin-login-card surface-card">
        <span className="admin-mark">AS</span>
        <p className="eyebrow">Private workspace</p>
        <h1>Admin sign in</h1>
        <p>Sign in with the owner’s GitHub account to manage project curation.</p>
        {params.error === "unauthorized" ? <p className="admin-message" role="alert">This GitHub account is not allowed to access the admin area.</p> : null}
        {!configured ? (
          <p className="admin-message" role="status">Admin sign in is not configured. Add the GitHub OAuth and Neon database environment variables to enable it.</p>
        ) : (
          <form action={async () => { "use server"; await signIn("github", { redirectTo: "/admin/projects" }); }}>
            <button className="button button-primary admin-login-button" type="submit"><LogIn size={18} aria-hidden="true" /> Continue with GitHub</button>
          </form>
        )}
      </section>
    </main>
  );
}
