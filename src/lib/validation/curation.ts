import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((value) => value || null);

export const CurationInputSchema = z.object({
  repoId: z.coerce.number().int().positive(),
  featured: z.boolean(),
  featuredOrder: z.number().int().min(0).max(999).nullable(),
  hidden: z.boolean(),
  summaryOverride: optionalText(500),
  imageOverride: optionalText(300).refine((value) => value === null || value.startsWith("/images/projects/"), "Use a local image under /images/projects/"),
  category: optionalText(60),
  demoUrl: optionalText(500).refine((value) => value === null || /^https:\/\//i.test(value), "Use a verified HTTPS demo URL."),
});

export type CurationInput = z.infer<typeof CurationInputSchema>;
