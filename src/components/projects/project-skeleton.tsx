export function ProjectSkeleton() {
  return <div className="project-grid" aria-label="Loading projects">{[0, 1, 2].map((item) => <div key={item} className="project-card project-skeleton" aria-hidden="true"><div className="skeleton-visual" /><div className="skeleton-line" /><div className="skeleton-line short" /><div className="skeleton-line medium" /></div>)}</div>;
}
