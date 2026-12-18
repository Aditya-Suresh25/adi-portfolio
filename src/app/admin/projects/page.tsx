import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { listCurations } from "@/lib/db/curations";
import { fetchRepositories } from "@/lib/github/client";
import { siteConfig } from "@/lib/site-config";

export default async function AdminProjectsPage({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string; removed?: string }> }) {
  const params = await searchParams;
  const [curations, discovery] = await Promise.all([listCurations(), fetchRepositories(siteConfig.githubUsername)]);
  const repositories = discovery.ok ? new Map(discovery.repositories.map((repo) => [repo.id, repo])) : new Map();

  return (
    <main className="admin-page page-width">
      <div className="admin-topbar"><Link href="/" className="admin-back"><ArrowLeft size={15} aria-hidden="true" /> Portfolio</Link><SignOutButton /></div>
      <div className="admin-heading-row"><div><p className="eyebrow">Private workspace</p><h1>Project curation</h1><p>Curate GitHub-discovered repositories. GitHub remains the source of project records.</p></div><Link className="button button-primary" href="/admin/projects/new"><Plus size={17} aria-hidden="true" /> Add repository</Link></div>
      {params.saved ? <p className="admin-notice" role="status">Curation saved.</p> : null}
      {params.removed ? <p className="admin-notice" role="status">Curation removed. Eligible repositories can appear automatically again.</p> : null}
      {params.error ? <p className="admin-message" role="alert">{params.error === "rate-limit" ? "Too many updates. Try again in a minute." : params.error === "repository-unavailable" ? "That repository could not be verified against the live GitHub list." : "The update could not be completed. Check the repository and form values."}</p> : null}
      {!discovery.ok ? <p className="admin-message" role="status">Repository discovery is unavailable: {discovery.message}</p> : null}
      <section className="admin-table-card surface-card" aria-labelledby="curations-heading">
        <div className="admin-table-heading"><h2 id="curations-heading">Saved overrides <span>{curations.length}</span></h2><p>Featured, hidden, and overridden repositories</p></div>
        {curations.length ? <div className="admin-repo-list">{curations.map((item) => {
          const repo = repositories.get(item.repoId);
          return <article className="admin-repo-row" key={item.repoId}><div className="admin-repo-main"><span className="admin-repo-icon">{item.repoName.slice(0, 1).toUpperCase()}</span><div><h3>{item.repoName}</h3><p>{item.summaryOverride ?? repo?.description ?? "No repository description."}</p></div></div><div className="admin-badges">{item.hidden ? <span className="admin-badge badge-hidden">Hidden</span> : null}{item.featured ? <span className="admin-badge">Featured</span> : null}{!item.hidden && !item.featured ? <span className="admin-badge badge-muted">Override</span> : null}</div><Link className="admin-edit-link" href={`/admin/projects/${item.repoId}/edit`}>Edit <ArrowUpRight size={14} aria-hidden="true" /></Link></article>;
        })}</div> : <div className="admin-empty"><p>No curation overrides have been saved.</p><p>Eligible public repositories appear automatically on the portfolio.</p></div>}
      </section>
      <p className="admin-help">Showing the owner’s public repository overlay. <a href={siteConfig.links.github} target="_blank" rel="noreferrer">Open GitHub <ArrowUpRight size={13} aria-hidden="true" /></a></p>
    </main>
  );
}
