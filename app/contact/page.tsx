import type { Metadata } from 'next';
import { business, enquiryNotice } from '../../content/business';
import { navigation } from '../../content/labels';
import { platters } from '../../content/platters';
import { CopyEmail } from '../../components/copy-email';
import { LarderWatermark, PlatePins, TradeIcon } from '../../components/engraving';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { PlatterFacts } from '../../components/platter-ledger';
import { SiteLink } from '../../components/site-link';
import { HoursLedger, PhoneLink, VisitAddress, VisitMap } from '../../components/visit-ledger';
import { boardPrice } from '../../lib/food-format';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: navigation[3].label,
  description: 'Ask about grazing platters, bespoke boards and counter cuts, or find the shop and opening hours.',
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead eyebrow="Write to the counter" title="Platter orders & counter enquiries" motif="Mail">
      <p>Ask us about a grazing platter, a bespoke cheese-and-charcuterie board or a cut from the counter.</p>
    </PageHead>
    <div className="wax-paper relative overflow-hidden">
      <LarderWatermark variant="scale" className="-bottom-12 -left-12 hidden w-72 lg:block" />
      <div className="wrap relative grid items-start gap-7 pt-9 pb-15 lg:grid-cols-[1.15fr_.85fr] lg:gap-11 lg:pt-13 lg:pb-19">
        <div className="grid gap-7">
          <section className="order-docket grid gap-5 p-6 pt-8 md:p-9 md:pt-10">
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)]">Helpful details to include</h2>
            <ul className="deli-list grid gap-2.5">
              <li>Your preferred platter or approximate guest count</li>
              <li>Your preferred collection date and time window</li>
              <li>Dietary needs, vegetarian preferences or allergies, including whether to avoid unpasteurised cheese</li>
              <li>Favourite cheeses or cured meats, and anything we should know about the occasion</li>
            </ul>
            <p className="rule pt-4 text-muted">{enquiryNotice}</p>
            {hosted ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email}/>
              : <div className="border-2 border-dashed border-line-strong bg-kraft p-5">
                <h3>Email your enquiry</h3>
                <p className="mt-2 text-muted">Send the details to the counter team using our public email address.</p>
                <a className="button mt-4" href={`mailto:${business.email}`}>Open your email app <span aria-hidden="true">↗</span></a>
              </div>}
          </section>
          <section className="paper border border-line-strong bg-surface p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="eyebrow eyebrow-rule mb-1">Board sizes & collection notice</p>
                <h2 className="text-2xl">Platter notice at a glance</h2>
              </div>
              <SiteLink href="/platters/" className="text-link text-sm">Compare the boards <span aria-hidden="true">↗</span></SiteLink>
            </div>
            <ul className="ledger-sheet mt-4">
              {platters.map(platter => <li key={platter.id} className="ledger-line ledger-row-hover px-2 py-3">
                <div className="flex items-baseline gap-2.5">
                  <SiteLink href={`/platters/#${platter.id}`} className="font-display text-base font-semibold">{platter.name}</SiteLink>
                  <span className="leader" aria-hidden="true"/>
                  <span className="shrink-0 font-mono text-sm font-semibold text-accent-ink">{boardPrice(platter.priceGbp)}</span>
                </div>
                <div className="mt-1"><PlatterFacts platter={platter} showPrice={false}/></div>
              </li>)}
            </ul>
          </section>
        </div>
        <aside className="counter-card grid gap-6 p-6 md:p-8">
          <PlatePins />
          <div className="grid justify-items-start gap-2.5">
            <span className="emblem-seal size-10"><TradeIcon name="Mail" className="size-5"/></span>
            <h2 className="text-3xl">Public enquiries</h2>
            <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a>
            <div className="flex flex-wrap items-center gap-2"><CopyEmail email={business.email}/></div>
            <PhoneLink/>
          </div>
          {business.address && <div className="rule pt-5"><VisitAddress compact/></div>}
          <HoursLedger/>
          <VisitMap/>
        </aside>
      </div>
    </div>
  </>;
}
