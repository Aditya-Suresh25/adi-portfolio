import { NextRequest, NextResponse } from "next/server";
import { handlers } from "@/auth";
import { isAuthConfigured } from "@/lib/auth/config";
import { isDatabaseConfigured } from "@/lib/db";
import { consumeRequestLimit } from "@/lib/auth/rate-limit";

async function handle(request: Request, method: "GET" | "POST") {
  const path = new URL(request.url).pathname;
  if (!isAuthConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
  }
  if (path.includes("/signin")) {
    try {
      const ip = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
      if (!(await consumeRequestLimit("auth-signin", ip, 8, 15 * 60_000))) {
        return NextResponse.json({ error: "Too many sign-in attempts. Try again later." }, { status: 429 });
      }
    } catch {
      return NextResponse.json({ error: "Admin authentication is temporarily unavailable." }, { status: 503 });
    }
  }
  return handlers[method](new NextRequest(request));
}

export const GET = (request: Request) => handle(request, "GET");
export const POST = (request: Request) => handle(request, "POST");
