import { ProjectSkeleton } from "@/components/projects/project-skeleton";

export default function Loading() {
  return <main className="page-width loading-page" aria-busy="true"><p className="eyebrow">Loading portfolio</p><h1>One moment</h1><ProjectSkeleton /></main>;
}
