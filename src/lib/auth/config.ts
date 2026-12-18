export function isAuthConfigured(): boolean {
  return Boolean(process.env.AUTH_SECRET && process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET && process.env.ADMIN_GITHUB_ID);
}

export function isAdminGitHubId(id: string | number | undefined | null): boolean {
  const expected = process.env.ADMIN_GITHUB_ID;
  return Boolean(expected && id !== undefined && id !== null && String(id) === expected);
}
