import { createHash } from "node:crypto";
import { sql } from "drizzle-orm";
import { authRateLimits } from "../../../drizzle/schema";
import { getDatabase } from "@/lib/db";

export async function consumeRequestLimit(scope: string, ipAddress: string, limit: number, windowMs: number): Promise<boolean> {
  const key = createHash("sha256").update(`${scope}:${ipAddress}`).digest("hex");
  const now = Date.now();
  const resetAt = new Date(now + windowMs);
  const [row] = await getDatabase().insert(authRateLimits).values({ key, attempts: 1, resetAt })
    .onConflictDoUpdate({
      target: authRateLimits.key,
      set: {
        attempts: sql`CASE WHEN ${authRateLimits.resetAt} <= ${new Date(now)} THEN 1 ELSE ${authRateLimits.attempts} + 1 END`,
        resetAt: sql`CASE WHEN ${authRateLimits.resetAt} <= ${new Date(now)} THEN ${resetAt} ELSE ${authRateLimits.resetAt} END`,
        updatedAt: new Date(now),
      },
    })
    .returning({ attempts: authRateLimits.attempts });
  return (row?.attempts ?? limit + 1) <= limit;
}
