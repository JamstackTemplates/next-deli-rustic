import type { Metadata } from 'next';
import { Availability } from '../../components/counter-ledger';
import { LarderWatermark, SectionEdge, TradeIcon } from '../../components/engraving';
import { PageHead } from '../../components/page-head';
import { Chalkboard, SpecialRow } from '../../components/specials-board';
import { allergenNotice } from '../../content/business';
import { navigation } from '../../content/labels';
import { deliveryRhythm, larderPairings, weekLabel, weeklySpecials } from '../../content/specials';
import { gbp } from '../../lib/food-format';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: navigation[2].label,
  description: 'See the weekly chalkboard, supplier deliveries and larder pairings.',
  alternates: { canonical: absoluteUrl('/specials/') },
};

export default function SpecialsPage() {
  return <>
    <PageHead eyebrow="The weekly counter sheet" title={weekLabel} motif="Leaf" edge={false}>
      <p>Hot lunches from the press, guest wheels cut by weight and small batches for the larder.</p>
    </PageHead>
    <Chalkboard>
      <div className="border-b border-dashed border-[#6a5745] pt-4 pb-4 md:pt-7">
        <p className="eyebrow eyebrow-rule mb-1.5">Cut & cooked fresh</p>
        <h2>The chalkboard menu</h2>
      </div>
      <div className="mt-2 grid gap-x-10 md:grid-cols-2">
        {weeklySpecials.map(item => <SpecialRow key={item.id} item={item}/>)}
      </div>
      <p className="mt-5 max-w-[70ch] border-t border-dashed border-[#6a5745] pt-4 text-sm text-[#d9c9b4]">{allergenNotice}</p>
    </Chalkboard>

    <section className="wax-paper relative overflow-hidden bg-bg pt-14 pb-15 md:pt-19 md:pb-19">
      <LarderWatermark variant="botanical" className="-top-8 -right-8 hidden w-72 lg:block" />
      <div className="wrap relative">
        <div className="mb-2.5 flex items-center gap-3">
          <span className="emblem-seal size-9 shrink-0"><TradeIcon name="Clock" className="size-5"/></span>
          <p className="eyebrow">Weekly delivery rhythm</p>
        </div>
        <h2>When deliveries arrive</h2>
        <ol className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {deliveryRhythm.map(({ id, day, title, detail }) => <li key={id} className="dispatch-slip flex flex-col">
            <div className="dispatch-slip-head">
              <p className="eyebrow">{day}</p>
            </div>
            <div className="p-4">
              <h3 className="text-lg">{title}</h3>
              <p className="mt-2 text-sm text-muted">{detail}</p>
            </div>
          </li>)}
        </ol>
      </div>
    </section>

    <SectionEdge variant="scallop" bottomColor="var(--surface)" />
    <section className="deli-tile relative overflow-hidden bg-surface pt-10 pb-16 md:pt-14 md:pb-20">
      <LarderWatermark variant="scale" className="-right-10 -bottom-10 hidden w-72 lg:block" />
      <div className="wrap relative">
        <p className="eyebrow eyebrow-rule mb-2">The provisions shelf</p>
        <h2>Larder jars & accompaniments</h2>
        <div className="rule mt-6 grid gap-x-10 md:grid-cols-2">
          {larderPairings.map(item => <article key={item.id} className="ledger-line ledger-row-hover px-2 py-4">
            <div className="flex items-baseline gap-2.5"><h3 className="text-[1.15rem] leading-snug md:text-[1.28rem]">{item.name}</h3><span className="leader" aria-hidden="true"/><span className="font-mono text-sm font-medium whitespace-nowrap text-accent-ink">{gbp(item.priceGbp)}</span></div>
            <div className="mt-2 flex flex-wrap items-center gap-2"><span className="font-mono text-xs text-muted">{item.weight}</span><Availability available={item.available}/></div>
            <p className="mt-2 text-muted">{item.pairingNote}</p>
          </article>)}
        </div>
      </div>
    </section>
  </>;
}
