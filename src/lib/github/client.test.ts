import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchRepositories } from "@/lib/github/client";

function repository(id: number, overrides: Record<string, unknown> = {}) {
  return {
    id,
    name: `repo-${id}`,
    description: null,
    language: null,
    topics: [],
    html_url: `https://github.com/owner/repo-${id}`,
    homepage: null,
    fork: false,
    archived: false,
    size: 10,
    pushed_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

describe("GitHub repository client", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    delete process.env.GITHUB_TOKEN;
  });

  afterEach(() => vi.unstubAllGlobals());

  it("fetches all pages and tolerates optional or missing display metadata", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock
      .mockResolvedValueOnce(new Response(JSON.stringify(Array.from({ length: 100 }, (_, i) => repository(i + 1))), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify([repository(101, { description: "Verified project", language: "TypeScript", topics: ["web"] })]), { status: 200 }));

    const result = await fetchRepositories("owner/name");

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.repositories).toHaveLength(101);
    expect(result.repositories[0]).toMatchObject({ description: null, language: null, topics: [] });
    expect(fetchMock.mock.calls.map(([url]) => String(url))).toEqual([
      "https://api.github.com/users/owner%2Fname/repos?per_page=100&page=1&type=owner",
      "https://api.github.com/users/owner%2Fname/repos?per_page=100&page=2&type=owner",
    ]);
  });

  it("returns an honest empty list", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response("[]", { status: 200 }));
    await expect(fetchRepositories("owner")).resolves.toEqual({ ok: true, repositories: [] });
  });

  it.each([403, 429])("reports rate limit status %s and reset time", async (status) => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response("{}", {
      status,
      headers: { "x-ratelimit-reset": "1800000000" },
    }));
    await expect(fetchRepositories("owner")).resolves.toEqual({
      ok: false,
      kind: "rate-limit",
      message: "GitHub rate limit reached. Try again after 1800000000.",
    });
  });

  it("reports other HTTP and malformed payload errors", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response("{}", { status: 500 }));
    await expect(fetchRepositories("owner")).resolves.toMatchObject({ ok: false, kind: "http" });

    vi.mocked(fetch).mockResolvedValueOnce(new Response('{"not":"an array"}', { status: 200 }));
    await expect(fetchRepositories("owner")).resolves.toMatchObject({ ok: false, kind: "invalid-response" });
  });

  it("handles network failures without fabricating repository data", async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new TypeError("network unavailable"));
    await expect(fetchRepositories("owner")).resolves.toEqual({
      ok: false,
      kind: "network",
      message: "GitHub could not be reached right now.",
    });
  });

  it("keeps an optional token on server requests only", async () => {
    process.env.GITHUB_TOKEN = "server-only-test-token";
    vi.mocked(fetch).mockResolvedValueOnce(new Response("[]", { status: 200 }));
    await fetchRepositories("owner");
    expect(vi.mocked(fetch).mock.calls[0]?.[1]?.headers).toMatchObject({ Authorization: "Bearer server-only-test-token" });
  });
});
