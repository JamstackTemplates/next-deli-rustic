import type { Metadata } from 'next';
import { CounterFilter } from '../../components/counter-filter';
import { CutTicket, MeatLedgerRow } from '../../components/counter-ledger';
import { LarderWatermark, SectionEdge, TradeIcon, WaxPaperDivider } from '../../components/engraving';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { allergenNotice } from '../../content/business';
import { cheeses, curedMeats } from '../../content/counter';
import { labels, navigation } from '../../content/labels';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: navigation[0].label,
  description: 'Browse farmhouse cheeses and slow-cured meats cut to order at the delicatessen.',
  alternates: { canonical: absoluteUrl('/counter/') },
};

export default function CounterPage() {
  return <>
    <PageHead eyebrow="The cutting ledger" title="From the cheese wire to the slicer" motif="Salami">
      <p>Tell us how much you need and how you’ll serve it. We cut wedges and slice cured meats to order.</p>
      <p className="mt-3 flex flex-wrap gap-4 text-base"><a href="#cheeses" className="text-link">Cheeses</a><a href="#cured-meats" className="text-link">Cured meats</a></p>
    </PageHead>
    <CounterFilter
      cheeseHeading={<><p className="eyebrow eyebrow-rule mb-1.5">By the wedge</p><h2>Artisan cheeses</h2></>}
      meatHeading={<><p className="eyebrow eyebrow-rule mb-1.5">By the slice</p><h2>Cured meats & charcuterie</h2></>}
      divider={<WaxPaperDivider topColor="var(--bg)" bottomColor="var(--surface)" />}
      cheeseEntries={cheeses.map(cut => ({ id: cut.id, kind: cut.category, vegetarian: cut.vegetarian, available: cut.available, view: <CutTicket cut={cut}/> }))}
      meatEntries={curedMeats.map(cut => ({ id: cut.id, kind: cut.style, available: cut.available, view: <MeatLedgerRow cut={cut}/> }))}
    />
    <SectionEdge variant="tear" bottomColor="var(--kraft)" />
    <section className="wax-paper relative overflow-hidden bg-kraft">
      <LarderWatermark variant="wheel" className="-right-10 -bottom-10 hidden w-72 md:block" />
      <div className="wrap relative grid items-center gap-6 pt-11 pb-15 md:grid-cols-[1fr_auto] md:pt-13 md:pb-18">
        <div>
          <div className="mb-2.5 flex items-center gap-3">
            <span className="emblem-seal size-9 shrink-0"><TradeIcon name="Platter" className="size-5"/></span>
            <p className="eyebrow">Custom cuts & boards</p>
          </div>
          <h2>Need a particular cut?</h2>
          <p className="mt-3 max-w-[55ch]">Ask about a custom cut, a wedge for the oven or a board for the table.</p>
          <p className="mt-2 max-w-[65ch] text-sm text-muted">{allergenNotice}</p>
        </div>
        <SiteLink href="/contact/" className="button justify-self-start">{labels.platterEnquiry}</SiteLink>
      </div>
    </section>
  </>;
}
