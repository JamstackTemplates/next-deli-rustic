import { business } from '../content/business';
import { navigation, siteLabels } from '../content/labels';
import { LarderWatermark, SectionEdge, TradeIcon } from './engraving';
import { postalAddress } from './deli-details';
import { Wordmark } from './site-header';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <div className="relative z-10">
    <SectionEdge variant="chalk-frame" topColor="transparent" bottomColor="var(--slate)" strokeColor="#8a6d4d" overlap="top" />
    <footer className="slate relative overflow-hidden">
      <LarderWatermark variant="botanical" className="-right-8 -bottom-10 w-64 md:w-80" />
      <div className="wrap relative grid gap-7 py-10 md:grid-cols-[1fr_auto] md:items-end md:py-14">
        <div>
          <SiteLink href="/" className="inline-flex items-center gap-3 hover:no-underline">
            <span className="emblem-seal size-10 shrink-0"><TradeIcon name="Platter" className="size-5" /></span>
            <Wordmark />
          </SiteLink>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-wide text-[#d9c9b4]">
            {business.address && <span>{postalAddress}</span>}
            <a className="underline hover:text-chalk" href={`mailto:${business.email}`}>{business.email}</a>
          </p>
        </div>
        <nav aria-label={siteLabels.footerNav} className="nav-list flex flex-wrap gap-x-7 gap-y-2 border-t border-[#5a4836] pt-4 text-sm font-semibold md:border-t-0 md:pt-0">
          {navigation.map(link => <SiteLink key={link.href} href={link.href}>{link.label}</SiteLink>)}
        </nav>
      </div>
    </footer>
  </div>;
}
