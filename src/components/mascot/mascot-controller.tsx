"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getMascotPose, type MascotPose } from "@/components/mascot/mascot-state";
import { useActiveSection } from "@/hooks/use-active-section";
import type { PortfolioSection } from "@/types/portfolio";

type MascotContextValue = { activeSection: string; pose: MascotPose; projectName: string | null };
const Context = createContext<MascotContextValue>({ activeSection: "hero", pose: "wave", projectName: null });

export function MascotController({ children }: { children: ReactNode }) {
  const activeSection = useActiveSection();
  const [heroWave, setHeroWave] = useState(true);
  const [engagement, setEngagement] = useState<{ section: string; projectName: string | null } | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => setHeroWave(false), 2400);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function targetFor(target: EventTarget | null) {
      return target instanceof Element
        ? target.closest<HTMLElement>("[data-project-card], [data-mascot-section]")
        : null;
    }
    function sectionFor(target: HTMLElement) {
      const project = target.dataset.projectCard;
      const section = target.dataset.mascotSection ?? (project ? "projects" : null);
      return section ? { section, projectName: project ?? null } : null;
    }
    function staysInside(target: HTMLElement, relatedTarget: EventTarget | null) {
      return relatedTarget instanceof Node && target.contains(relatedTarget);
    }
    function onPointerOver(event: PointerEvent) {
      const target = targetFor(event.target);
      if (!target || staysInside(target, event.relatedTarget)) return;
      setEngagement(sectionFor(target));
    }
    function onPointerOut(event: PointerEvent) {
      const target = targetFor(event.target);
      if (!target || staysInside(target, event.relatedTarget)) return;
      setEngagement(null);
    }
    function onFocusIn(event: FocusEvent) {
      const target = targetFor(event.target);
      if (target) setEngagement(sectionFor(target));
    }
    function onFocusOut(event: FocusEvent) {
      const target = targetFor(event.target);
      if (target && !staysInside(target, event.relatedTarget)) setEngagement(null);
    }
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const section = engagement?.section ?? activeSection;
  const pose = section === "hero" ? (heroWave ? "wave" : "idle") : getMascotPose(section);
  return <Context.Provider value={{ activeSection: section, pose, projectName: engagement?.projectName ?? null }}>{children}</Context.Provider>;
}

function MascotPortrait({ pose, variant = "section", projectName = null }: { pose: MascotPose; variant?: "hero" | "section"; projectName?: string | null }) {
  return <span className={variant === "hero" ? "mascot-inline mascot-hero-sticker" : "mascot-inline"} data-reveal={variant === "hero" ? undefined : "mascot"} data-pose={pose} data-project-reaction={projectName ? "true" : undefined} aria-hidden="true">
    <span className="mascot-orbit">
      <Image key={pose} className="mascot-image" src={`/images/mascot/${pose}.webp`} alt="" fill sizes={variant === "hero" ? "(max-width: 720px) 86vw, 460px" : "132px"} priority={pose === "wave"} unoptimized decoding="async" />
    </span>
    <span className="mascot-caption">{projectName ? `Looking at ${projectName}` : `${pose[0].toUpperCase()}${pose.slice(1)} mode`}</span>
  </span>;
}

export function MascotInline({ section, variant = "section" }: { section: PortfolioSection; variant?: "hero" | "section" }) {
  const { activeSection, pose, projectName } = useContext(Context);
  // Keep one sticker anchored to every section. The active section can change
  // the current pose, but should never make the other section art disappear.
  const sectionPose = activeSection === section ? pose : getMascotPose(section);
  return <MascotPortrait pose={sectionPose} variant={variant} projectName={activeSection === section ? projectName : null} />;
}

export function useMascotState() {
  return useContext(Context);
}
