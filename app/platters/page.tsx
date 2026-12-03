import type { Metadata } from 'next';
import { Allergens, Availability } from '../../components/counter-ledger';
import { ChalkboardCornerFlourish, LarderWatermark, PlatePins, SectionEdge, TradeIcon, WaxPaperDivider } from '../../components/engraving';
import { PageHead } from '../../components/page-head';
import { PlatterFacts, PlatterIllustration } from '../../components/platter-ledger';
import { SiteLink } from '../../components/site-link';
import { allergenNotice, enquiryNotice } from '../../content/business';
import { cheeses, curedMeats } from '../../content/counter';
import { labels, navigation } from '../../content/labels';
import { platters } from '../../content/platters';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: navigation[1].label,
  description: 'Compare made-to-order grazing boards by guest count, cut selection and collection notice.',
  alternates: { canonical: absoluteUrl('/platters/') },
};

const cuts = new Map([...cheeses, ...curedMeats].map(cut => [cut.id, cut]));

export default function PlattersPage() {
  return <>
    <PageHead eyebrow="The platter ledger" title="Boards for gathering" motif="Platter" bottomColor="var(--surface)">
      <p>We prepare grazing platters to order for collection. Choose a board by guest count, then send us an enquiry.</p>
    </PageHead>
    {platters.map((platter, index) => (
      <div key={platter.id}>
        {index > 0 && (
          <SectionEdge
            variant="tear"
            bottomColor={index % 2 ? 'var(--bg)' : 'var(--surface)'}
          />
        )}
        <section id={platter.id} className={`specimen relative overflow-hidden ${index % 2 ? 'wax-paper bg-bg' : 'deli-tile bg-surface'}`}>
          <div className="wrap relative grid items-center gap-7 pt-10 pb-14 md:grid-cols-[1fr_1fr] md:gap-13 md:pt-13 md:pb-17">
            <div className={`plate-mount ${index % 2 ? 'md:order-2' : ''}`}>
              <div className="hero-plate specimen-plate grid min-h-42 place-items-center p-4 md:min-h-68">
                <PlatePins />
                <ChalkboardCornerFlourish className="plate-corner top-3 left-3 max-w-20"/>
                <PlatterIllustration platter={platter}/>
                <ChalkboardCornerFlourish className="plate-corner right-3 bottom-3 max-w-20 rotate-180"/>
              </div>
            </div>
            <div>
              <div className="mb-2.5 flex flex-wrap gap-2">
                <span className={platter.dietary === labels.vegetarian ? 'stamp stamp-green' : 'stamp'}>{platter.dietary}</span>
                {!platter.available && <Availability available={false}/>}
              </div>
              <h2 className="mb-2 text-[clamp(1.75rem,3.3vw,2.65rem)]">{platter.name}</h2>
              <PlatterFacts platter={platter}/>
              <p className="mt-3">{platter.summary}</p>
              <ul className="deli-list rule mt-4 grid gap-x-5 gap-y-1.5 py-3 text-sm sm:grid-cols-2">
                {platter.includes.map(item => <li key={item}>{item}</li>)}
              </ul>
              <div className="mb-3.5 flex flex-wrap gap-1.5">
                {[...platter.featuredCheeseIds, ...platter.featuredMeatIds].map(id => {
                  const cut = cuts.get(id);
                  return cut && <SiteLink key={id} href={`/counter/#${id}`} className="stamp">{cut.name}</SiteLink>;
                })}
              </div>
              <Allergens values={platter.allergens}/>
              <SiteLink href="/contact/" className="button mt-4">{labels.platterEnquiry}</SiteLink>
            </div>
          </div>
        </section>
      </div>
    ))}

    <SectionEdge variant="serrated" bottomColor="var(--kraft)" />
    <section className="wax-paper relative overflow-hidden bg-kraft py-11 md:py-15">
      <div className="wrap relative">
        <p className="eyebrow eyebrow-rule mb-2">From enquiry to collection</p>
        <h2>How platter enquiries work</h2>
        <ol className="steps-strip mt-7 grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          <li className="px-5 py-6 md:px-7"><span aria-hidden="true" className="step-seal mb-3.5">01</span><h3>Choose a board</h3><p className="mt-2 text-muted">Check the serving range and give us the notice shown above.</p></li>
          <li className="px-5 py-6 md:px-7"><span aria-hidden="true" className="step-seal mb-3.5">02</span><h3>Send the details</h3><p className="mt-2 text-muted">Include your guest count, collection window and any dietary requirements.</p></li>
          <li className="px-5 py-6 md:px-7"><span aria-hidden="true" className="step-seal mb-3.5">03</span><h3>Wait for our reply</h3><p className="mt-2 text-muted">We’ll confirm availability and arrange collection with you.</p></li>
        </ol>
        <p className="mt-5 max-w-[62ch] text-muted">{enquiryNotice}</p>
      </div>
    </section>

    <WaxPaperDivider topColor="var(--kraft)" bottomColor="var(--bg)" />
    <section className="bg-bg pt-2 pb-16 md:pb-20">
      <aside className="wrap advisory-slip my-6 grid gap-5 p-6 md:grid-cols-[.8fr_1.2fr] md:items-center md:gap-10 md:p-9">
        <LarderWatermark variant="botanical" className="-right-8 -bottom-10 hidden w-60 md:block" />
        <div className="relative">
          <div className="mb-3 flex items-center gap-3">
            <span className="emblem-seal size-10 shrink-0"><TradeIcon name="Leaf" className="size-5 text-sage"/></span>
            <p className="eyebrow">Counter care</p>
          </div>
          <h2 className="text-3xl">Allergens & unpasteurised dairy</h2>
        </div>
        <div className="relative grid gap-3 border-t border-dashed border-line-strong pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <p>{allergenNotice}</p>
          <p className="text-muted">Some of our cheeses are made with unpasteurised milk. Tell us if you want us to leave those off your board or use vegetarian-rennet cheeses.</p>
        </div>
      </aside>
    </section>
  </>;
}
