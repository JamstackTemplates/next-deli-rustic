import type { ReactNode } from 'react';
import { type WeeklySpecial } from '../content/specials';
import { labels } from '../content/labels';
import { gbp } from '../lib/food-format';
import { Allergens, Availability } from './counter-ledger';
import { ChalkboardCornerFlourish, LarderWatermark, SectionEdge } from './engraving';

export function Chalkboard({ children }: { children: ReactNode }) {
  return <div className="relative">
    <SectionEdge variant="chalk-frame" topColor="transparent" bottomColor="var(--slate)" strokeColor="#8a6d4d" overlap="top" />
    <section className="slate relative overflow-hidden py-9 md:py-13">
      <LarderWatermark variant="botanical" className="-top-8 -left-10 w-64 md:w-80" />
      <div className="wrap chalk-frame relative px-5 py-8 md:px-12 md:py-11">
        <ChalkboardCornerFlourish className="pointer-events-none absolute top-1.5 left-1.5 w-11 text-[#c99e68] opacity-60 md:w-24" />
        <ChalkboardCornerFlourish className="pointer-events-none absolute top-1.5 right-1.5 w-11 -scale-x-100 text-[#c99e68] opacity-45 md:w-24" />
        <ChalkboardCornerFlourish className="pointer-events-none absolute bottom-1.5 left-1.5 w-11 -scale-y-100 text-[#c99e68] opacity-45 md:w-24" />
        <ChalkboardCornerFlourish className="pointer-events-none absolute right-1.5 bottom-1.5 w-11 rotate-180 text-[#c99e68] opacity-60 md:w-24" />
        <div className="relative">{children}</div>
      </div>
    </section>
    <SectionEdge variant="chalk-frame" topColor="transparent" bottomColor="var(--slate)" strokeColor="#8a6d4d" flip overlap="bottom" />
  </div>;
}

export function SpecialRow({ item, compact = false }: { item: WeeklySpecial; compact?: boolean }) {
  return <article className={`border-b border-dashed border-[#6a5745] py-4 last:border-b-0 ${compact ? '' : 'md:[&:nth-last-child(2):nth-child(odd)]:border-b-0'}`}>
    <div className="flex flex-wrap items-center gap-2">
      <span className="stamp">{item.tag}</span>
      {item.rawMilk && <span className="stamp">{labels.rawMilk}</span>}
      {(!compact || !item.available) && <Availability available={item.available}/>}
    </div>
    <div className="mt-2 flex items-baseline gap-2.5">
      <h3 className="text-[1.15rem] leading-snug md:text-[1.28rem]">{item.name}</h3><span className="leader" aria-hidden="true"/>
      <span className="shrink-0 font-mono text-sm font-medium text-[#f3cc94]">{gbp(item.priceGbp)}</span>
    </div>
    <p className="mt-1.5 font-mono text-xs text-[#d9c9b4]">{item.availabilityWindow} · {item.unit}</p>
    {!compact && <div className="mt-2 grid gap-1 text-[#e2d3bd]"><p>{item.description}</p><Allergens values={item.allergens}/></div>}
  </article>;
}
