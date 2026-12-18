"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useMascotState } from "@/components/mascot/mascot-controller";

export type NavItem = { href: string; label: string };

export function MobileNav({ items }: { items: NavItem[] }) {
  const { activeSection } = useMascotState();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 721px)");
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      desktopQuery.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <div className="mobile-nav" ref={menuRef}>
      <button
        ref={buttonRef}
        className="icon-button mobile-nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav-panel" aria-label="Mobile navigation">
          <div className="mobile-nav-heading"><span>Navigate</span><span>{items.length} sections</span></div>
          {items.map((item, index) => {
            const section = item.href === "#home" ? "hero" : item.href.slice(1);
            return <a key={item.href} ref={index === 0 ? firstLinkRef : undefined} href={item.href} aria-current={activeSection === section ? "location" : undefined} onClick={() => setOpen(false)}>
              <span>{item.label}</span><ArrowUpRight size={16} aria-hidden="true" />
            </a>;
          })}
        </nav>
      )}
    </div>
  );
}
