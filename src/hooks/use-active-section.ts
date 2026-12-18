"use client";

import { useEffect, useMemo, useState } from "react";

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("hero");
  const sectionSelector = useMemo(() => "[data-mascot-section]", []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(sectionSelector));
    if (!sections.length) return;

    function updateActiveSection() {
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const footer = sections.find((section) => section.dataset.mascotSection === "footer");
      if (atPageEnd && footer?.dataset.mascotSection) {
        setActiveSection((current) => current === "footer" ? current : "footer");
        return;
      }

      const activationLine = Math.min(window.innerHeight * 0.42, window.innerHeight - 96);
      const currentSection = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= activationLine && rect.bottom > activationLine;
      });
      const closestSection = currentSection ?? sections.reduce<HTMLElement | null>((closest, section) => {
        const rect = section.getBoundingClientRect();
        const distance = Math.min(Math.abs(rect.top - activationLine), Math.abs(rect.bottom - activationLine));
        if (!closest) return section;
        const closestRect = closest.getBoundingClientRect();
        const closestDistance = Math.min(Math.abs(closestRect.top - activationLine), Math.abs(closestRect.bottom - activationLine));
        return distance < closestDistance ? section : closest;
      }, null);
      const next = closestSection?.dataset.mascotSection;
      if (next) setActiveSection((current) => current === next ? current : next);
    }

    let frame = 0;
    function scheduleUpdate() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    }

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && typeof window.IntersectionObserver === "function") {
      observer = new window.IntersectionObserver(scheduleUpdate, {
        rootMargin: "-22% 0px -42% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.7],
      });
      sections.forEach((section) => observer?.observe(section));
    }

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [sectionSelector]);

  return activeSection;
}
