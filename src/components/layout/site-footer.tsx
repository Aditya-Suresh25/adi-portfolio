import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer" data-mascot-section="footer">
      <div className="page-width footer-inner">
        <p>© {new Date().getFullYear()} {siteConfig.owner}</p>
        <div className="footer-links">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={siteConfig.links.email}>Email <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
