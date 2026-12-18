import { siteContent } from "@/data/site-content";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { JourneySection } from "@/components/sections/journey-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { MascotController, MascotInline } from "@/components/mascot/mascot-controller";
import { getPublicProjects } from "@/lib/github/get-public-projects";
import { skills } from "@/data/skills";

export const revalidate = 3600;

export default async function HomePage() {
  const { result, projects } = await getPublicProjects();
  const hasJourney = siteContent.journey.length > 0;
  const hasSkills = skills.length > 0;

  return (
    <MascotController>
      <CursorGlow />
      <SiteHeader hasJourney={hasJourney} hasSkills={hasSkills} />
      <main id="main">
        <HeroSection mascot={<MascotInline section="hero" variant="hero" />} />
        <AboutSection mascot={<MascotInline section="about" />} />
        {hasSkills ? <SkillsSection mascot={<MascotInline section="skills" />} /> : null}
        <ProjectsSection result={result} projects={projects} mascot={<MascotInline section="projects" />} />
        <JourneySection items={siteContent.journey} mascot={<MascotInline section="journey" />} />
        <ContactSection mascot={<MascotInline section="contact" />} />
      </main>
      <SiteFooter />
    </MascotController>
  );
}
