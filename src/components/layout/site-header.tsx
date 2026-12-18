"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileNav, type NavItem } from "@/components/layout/mobile-nav";
import { useMascotState } from "@/components/mascot/mascot-controller";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader({ hasJourney = false, hasSkills = false }: { hasJourney?: boolean; hasSkills?: boolean }) {
  const { activeSection } = useMascotState();
  const items: NavItem[] = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    ...(hasSkills ? [{ href: "#skills", label: "Skills" }] : []),
    { href: "#projects", label: "Projects" },
    ...(hasJourney ? [{ href: "#journey", label: "Journey" }] : []),
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner page-width">
          <Link href="#home" className="brand" aria-label={siteConfig.title}>
            <span className="brand-mark" aria-hidden="true">AS</span>
            <span>Aditya Suresh<span className="brand-suffix"> Dev Portfolio</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {items.map((item) => {
              const section = item.href === "#home" ? "hero" : item.href.slice(1);
              return <a key={item.href} href={item.href} aria-current={activeSection === section ? "location" : undefined}>{item.label}</a>;
            })}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <a className="button button-small button-primary header-contact" href="#contact">Get in touch</a>
            <MobileNav items={items} />
          </div>
        </div>
      </header>
    </>
  );
}
