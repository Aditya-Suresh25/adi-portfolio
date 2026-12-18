import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { saveCuration } from "@/app/admin/projects/actions";
import { fetchRepositories } from "@/lib/github/client";
import { siteConfig } from "@/lib/site-config";

export default async function NewCurationPage() {
  const result = await fetchRepositories(siteConfig.githubUsername);
  return (
    <main className="admin-page page-width admin-form-page">
      <Link href="/admin/projects" className="admin-back"><ArrowLeft size={15} aria-hidden="true" /> Curation list</Link>
      <p className="eyebrow">GitHub repository</p><h1>Add curation</h1>
      {!result.ok ? <div className="admin-message" role="alert">Could not load repositories: {result.message}</div> : (
        <form className="admin-form surface-card" action={saveCuration}>
          <label>Repository<select name="repoId" required defaultValue=""><option value="" disabled>Select a discovered repository</option>{result.repositories.map((repo) => <option key={repo.id} value={repo.id}>{repo.name}{repo.fork ? " · fork" : ""}{repo.archived ? " · archived" : ""}</option>)}</select></label>
          <p className="admin-form-hint">Choosing a repository creates curation metadata only. Its live details continue to come from GitHub.</p>
          <CurationFields />
          <div className="admin-form-actions"><button className="button button-primary" type="submit">Save curation</button><Link className="button button-quiet" href="/admin/projects">Cancel</Link></div>
        </form>
      )}
    </main>
  );
}

function CurationFields() {
  return <>
    <label className="admin-checkbox"><input type="checkbox" name="featured" /> Feature this repository</label>
    <label>Featured order<input type="number" name="featuredOrder" min="0" max="999" placeholder="Optional" /></label>
    <label className="admin-checkbox"><input type="checkbox" name="hidden" /> Hide from the public portfolio</label>
    <label>Summary override<textarea name="summaryOverride" maxLength={500} rows={3} placeholder="Optional, owner-written summary" /></label>
    <label>Category<input name="category" maxLength={60} placeholder="Optional" /></label>
    <label>Local screenshot path<input name="imageOverride" maxLength={300} placeholder="/images/projects/example.webp" /></label>
    <label>Verified HTTPS demo URL<input name="demoUrl" type="url" maxLength={500} placeholder="https://…" /></label>
    <p className="admin-form-hint">Only enter a live demo after checking it. Image overrides must point to an approved local project image.</p>
  </>;
}
