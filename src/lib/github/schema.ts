import { z } from "zod";

export const GitHubRepositorySchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  description: z.string().nullable(),
  language: z.string().nullable(),
  topics: z.array(z.string()).default([]),
  html_url: z.url(),
  homepage: z.string().nullable().optional().transform((value) => value || null),
  fork: z.boolean(),
  archived: z.boolean(),
  size: z.number().nonnegative().default(0),
  pushed_at: z.iso.datetime(),
});

export const GitHubRepositoriesSchema = z.array(GitHubRepositorySchema);
