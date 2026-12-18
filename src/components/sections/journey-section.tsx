import { SectionHeading } from "@/components/sections/section-heading";
import type { ReactNode } from "react";

export type JourneyItem = { date: string; title: string; detail: string };

export function JourneySection({ items, mascot }: { items: JourneyItem[]; mascot?: ReactNode }) {
  if (!items.length) return null;
  return (
    <section id="journey" data-mascot-section="journey" className="content-section section-anchor page-width">
      <div className="mascot-heading-row">
        <SectionHeading eyebrow="Along the way" title="Journey" />
        {mascot}
      </div>
      <ol className="journey-list">{items.map((item) => <li key={`${item.date}-${item.title}`}><time>{item.date}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}</ol>
    </section>
  );
}
