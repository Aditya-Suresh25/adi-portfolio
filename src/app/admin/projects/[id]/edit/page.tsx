import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCuration } from "@/lib/db/curations";
import { fetchRepositories } from "@/lib/github/client";
import { siteConfig } from "@/lib/site-config";
import { removeCuration, saveCuration } from "@/app/admin/projects/actions";

export default async function EditCurationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const repoId = Number(id);
  if (!Number.isInteger(repoId) || repoId <= 0) notFound();
  const [curation, discovery] = await Promise.all([getCuration(repoId), fetchRepositories(siteConfig.githubUsername)]);
  if (!curation) notFound();
  const repo = discovery.ok ? discovery.repositories.find((item) => item.id === repoId) : undefined;

  return (
    <main className="admin-page page-width admin-form-page">
      <Link href="/admin/projects" className="admin-back"><ArrowLeft size={15} aria-hidden="true" /> Curation list</Link>
      <p className="eyebrow">GitHub repository</p><h1>Edit {repo?.name ?? curation.repoName}</h1>
      {!repo ? <p className="admin-message" role="status">This repository is not currently available in the public GitHub response. You can remove its curation record.</p> : (
        <form className="admin-form surface-card" action={saveCuration}>
          <input type="hidden" name="repoId" value={repoId} />
          <div className="admin-selected-repo"><strong>{repo.name}</strong><span>{repo.description ?? "No repository description"}</span></div>
          <label className="admin-checkbox"><input type="checkbox" name="featured" defaultChecked={curation.featured} /> Feature this repository</label>
          <label>Featured order<input type="number" name="featuredOrder" min="0" max="999" defaultValue={curation.featuredOrder ?? ""} placeholder="Optional" /></label>
          <label className="admin-checkbox"><input type="checkbox" name="hidden" defaultChecked={curation.hidden} /> Hide from the public portfolio</label>
          <label>Summary override<textarea name="summaryOverride" maxLength={500} rows={3} defaultValue={curation.summaryOverride ?? ""} /></label>
          <label>Category<input name="category" maxLength={60} defaultValue={curation.category ?? ""} /></label>
          <label>Local screenshot path<input name="imageOverride" maxLength={300} defaultValue={curation.imageOverride ?? ""} placeholder="/images/projects/example.webp" /></label>
          <label>Verified HTTPS demo URL<input name="demoUrl" type="url" maxLength={500} defaultValue={curation.demoUrl ?? ""} placeholder="https://…" /></label>
          <p className="admin-form-hint">Only enter a live demo after checking it. Image overrides must point to an approved local project image.</p>
          <div className="admin-form-actions"><button className="button button-primary" type="submit">Save changes</button><Link className="button button-quiet" href="/admin/projects">Cancel</Link></div>
        </form>
      )}
      <form className="admin-remove-form" action={removeCuration}><input type="hidden" name="repoId" value={repoId} /><button className="text-button text-danger" type="submit">Remove curation override</button></form>
    </main>
  );
}
