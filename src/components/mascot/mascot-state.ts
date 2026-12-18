import type { PortfolioSection } from "@/types/portfolio";

export type MascotPose = "idle" | "wave" | "curious" | "focused" | "proud" | "thinking" | "happy";

export const mascotPoseBySection: Record<PortfolioSection, MascotPose> = {
  hero: "wave",
  about: "curious",
  skills: "focused",
  projects: "proud",
  journey: "thinking",
  contact: "happy",
  footer: "idle",
};

export function getMascotPose(section: PortfolioSection | string | null | undefined): MascotPose {
  if (!section || !(section in mascotPoseBySection)) return "idle";
  return mascotPoseBySection[section as PortfolioSection];
}
