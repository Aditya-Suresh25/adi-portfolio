import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth/authorization";

export const dynamic = "force-dynamic";

export default async function AdminProjectsLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <>{children}</>;
}
