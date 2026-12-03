import type { Metadata } from 'next';
import { business, enquiryNotice, headline, introduction } from '../content/business';
import { cheeses, curedMeats } from '../content/counter';
import { labels } from '../content/labels';
import { platters } from '../content/platters';
import { weekLabel, weeklySpecials } from '../content/specials';
import { CutTicket } from '../components/counter-ledger';
import { ChalkboardCornerFlourish, LarderWatermark, PlatePins, SectionEdge, WaxPaperDivider } from '../components/engraving';
import { Hero } from '../components/hero';
import { PlatterFacts, PlatterIllustration } from '../components/platter-ledger';
import { SiteLink } from '../components/site-link';
import { Chalkboard, SpecialRow } from '../components/specials-board';
import { AddressSummary, HoursBadge, HoursLedger, PhoneLink, VisitAddress, VisitMap } from '../components/visit-ledger';
import { absoluteUrl } from '../lib/paths';
import { boardPrice } from '../lib/food-format';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function HomePage() {
  const featuredCuts = [...cheeses, ...curedMeats].filter(cut => cut.featured);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}/>
    <Hero>
      <p className="eyebrow eyebrow-rule">Cheese · Charcuterie · Larder</p>
      <Hero.Heading>{headline}</Hero.Heading>
      <Hero.Introduction>{introduction}</Hero.Introduction>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-7">
        <SiteLink href="/contact/" className="button">{labels.platterEnquiry}<span aria-hidden="true">→</span></SiteLink>
        <SiteLink href="/counter/" className="text-link">Browse the counter</SiteLink>
      </div>
      {(business.hours.length > 0 || business.address) && <div className="mt-4 flex max-w-[34rem] flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-line-strong pt-3.5 text-xs lg:mt-7 lg:pt-4">
        <HoursBadge/><AddressSummary/>
      </div>}
    </Hero>

    <SectionEdge variant="tear" bottomColor="var(--kraft)" />
    <section className="wax-paper relative overflow-hidden bg-kraft pt-9 pb-14 md:pt-13 md:pb-19">
      <div className="wrap relative">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div><p className="eyebrow eyebrow-rule mb-1.5">From the cutting board</p><h2>On the counter</h2></div>
          <SiteLink href="/counter/" className="text-link">See all the cuts <span aria-hidden="true">↗</span></SiteLink>
        </div>
        <div className="rail grid grid-cols-1 gap-x-5 gap-y-11 pt-2 sm:grid-cols-2 lg:grid-cols-4 lg:pt-7">
          {featuredCuts.map(cut => <CutTicket key={cut.id} cut={cut} compact/>)}
        </div>
      </div>
    </section>

    <Chalkboard>
      <div className="grid gap-4 md:grid-cols-[.85fr_1.15fr] md:items-center md:gap-12">
        <div className="px-1 md:pl-8">
          <p className="eyebrow eyebrow-rule mb-2">{weekLabel}</p>
          <h2>Weekly specials</h2>
          <p className="mt-3 max-w-[30ch] text-[#e2d3bd]">A hot lunch, a guest wheel and something good to take home.</p>
          <SiteLink href="/specials/" className="text-link mt-5 inline-block">Read the full chalkboard <span aria-hidden="true">↗</span></SiteLink>
        </div>
        <div>{weeklySpecials.filter(item => item.featuredOnHome).map(item => <SpecialRow key={item.id} item={item} compact/>)}</div>
      </div>
    </Chalkboard>

    <section className="paper relative overflow-hidden bg-surface pt-14 pb-11 md:pt-19 md:pb-16">
      <LarderWatermark variant="wheel" className="-right-16 -bottom-14 hidden w-80 lg:block" />
      <div className="wrap relative grid items-center gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-12">
        <div className="board-showcase grid justify-items-center gap-3 px-7 py-8">
          <PlatePins />
          <ChalkboardCornerFlourish className="pointer-events-none absolute top-2.5 left-2.5 w-11 text-ochre opacity-65" />
          <ChalkboardCornerFlourish className="pointer-events-none absolute right-2.5 bottom-2.5 w-11 rotate-180 text-ochre opacity-65" />
          {platters.filter(platter => platter.boardShape !== 'oval' || platter.dietary === 'Vegetarian').map(platter => <PlatterIllustration key={platter.id} platter={platter}/>)}
        </div>
        <div>
          <p className="eyebrow eyebrow-rule mb-2">Cut, folded & arranged to order</p>
          <h2>Grazing platters</h2>
          <p className="mt-3 text-muted">From a supper for four to a board that runs the length of the table.</p>
          <ul className="ledger-sheet mt-5">
            {platters.map(platter => <li key={platter.id} className="ledger-line ledger-row-hover px-2 py-3.5">
              <div className="flex items-baseline gap-2.5">
                <SiteLink href={`/platters/#${platter.id}`} className="font-display text-lg font-semibold leading-snug">{platter.name}</SiteLink>
                <span className="leader" aria-hidden="true"/>
                <span className="shrink-0 font-mono text-sm font-semibold text-accent-ink">{boardPrice(platter.priceGbp)}</span>
              </div>
              <div className="mt-1"><PlatterFacts platter={platter} showPrice={false}/></div>
              {!platter.available && <p className="mt-1 text-sm text-muted">{labels.unavailable}</p>}
            </li>)}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <SiteLink href="/contact/" className="button">{labels.platterEnquiry}</SiteLink>
            <SiteLink href="/platters/" className="text-link">Compare the boards</SiteLink>
          </div>
          <p className="mt-3 max-w-[51ch] text-sm text-muted">{enquiryNotice}</p>
        </div>
      </div>
    </section>

    <WaxPaperDivider topColor="var(--surface)" bottomColor="var(--bg)" />
    <section className="wax-paper relative overflow-hidden bg-bg">
      <LarderWatermark variant="scale" className="-bottom-10 -left-12 hidden w-72 lg:block" />
      <div className="wrap relative grid items-stretch gap-8 pt-6 pb-16 md:grid-cols-[.85fr_1.15fr] md:gap-12 md:pb-20">
        <div className="grid gap-5">
          <VisitAddress/>
          <p className="flex flex-wrap gap-x-4 gap-y-1"><a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a><PhoneLink/></p>
          <HoursLedger/>
        </div>
        <VisitMap/>
      </div>
    </section>
  </>;
}
