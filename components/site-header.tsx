import { DarkModeToggle } from 'jamstacks';
import { navigation, siteLabels } from '../content/labels';
import { site } from '../lib/site';
import { TradeIcon } from './engraving';
import { SiteLink } from './site-link';

export function Wordmark() {
  const parts = site.name.split('&');
  return <span className="wordmark">{parts.map((part, index) => (
    <span key={index}>{index > 0 && <i>&amp;</i>}{part}</span>
  ))}</span>;
}

export function SiteHeader() {
  return <header className="site-header">
    <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5 py-3.5 lg:grid-cols-[1fr_auto_auto] lg:gap-x-8 lg:py-4.5">
      <SiteLink href="/" className="col-start-1 row-start-1 flex min-w-0 items-center gap-3 justify-self-start hover:no-underline">
        <span className="emblem-seal size-9 shrink-0 lg:size-11"><TradeIcon name="Platter" className="size-5 lg:size-6" /></span>
        <Wordmark />
      </SiteLink>
      <nav aria-label={siteLabels.mainNav} className="nav-list col-span-2 row-start-2 flex justify-between gap-3 border-t border-line pt-2.5 text-sm font-bold lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:gap-8 lg:border-0 lg:pt-0 lg:text-base">
        {navigation.map(link => <SiteLink key={link.href} href={link.href} markCurrent="page">{link.label}</SiteLink>)}
      </nav>
      <div className="col-start-2 row-start-1 lg:col-start-3"><DarkModeToggle style={{ width: 44, height: 44 }} /></div>
    </div>
  </header>;
}
