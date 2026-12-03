import { cheeseCategories, cureStyles, type Cheese, type CuredMeat } from '../content/counter';
import { labels, siteLabels } from '../content/labels';
import { gbp } from '../lib/food-format';
import { CounterTagFrame, TradeIcon } from './engraving';
import { SiteLink } from './site-link';

export function Availability({ available }: { available: boolean }) {
  return <span className={available ? 'stamp stamp-green' : 'stamp'}>{available ? labels.available : labels.unavailable}</span>;
}

export function Allergens({ values }: { values: readonly string[] }) {
  return <p className="text-sm"><strong>{labels.allergens}</strong> · {values.length ? values.join(', ') : labels.noneDeclared}</p>;
}

function CutPrice({ price }: { price: number }) {
  return <span className="font-mono text-sm font-medium whitespace-nowrap">{gbp(price)} <span className="text-xs">/ 100g</span></span>;
}

export function CutTicket({ cut, compact = false }: { cut: Cheese | CuredMeat; compact?: boolean }) {
  const cheese = 'milk' in cut ? cut : undefined;
  return <article className="ticket h-full" id={compact ? undefined : cut.id}>
    <CounterTagFrame/>
    <div className="mb-4 grid gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <TradeIcon name={cheese?.milk ?? 'Salami'} className="size-5 shrink-0 text-ochre"/>
        <span className="eyebrow">{'category' in cut ? cheeseCategories[cut.category] : cureStyles[cut.style]}</span>
      </div>
      <h3>{compact ? <SiteLink href={`/counter/#${cut.id}`}>{cut.name}</SiteLink> : cut.name}</h3>
      <p className="font-mono text-xs text-muted">{cut.origin}{cheese && <> · {cheese.milk}</>}</p>
      <div className="flex flex-wrap gap-1.5">
        {cheese && <span className="stamp">{cheese.pasteurised ? labels.pasteurised : labels.rawMilk}</span>}
        <span className="stamp">{'aged' in cut ? cut.aged : cut.cureDuration}</span>
        {cheese?.vegetarian && <span className="stamp stamp-green"><TradeIcon name="Leaf" className="size-3.5"/>{labels.vegetarian}</span>}
      </div>
      {!compact && <>
        <p>{cut.tastingNote}</p>
        <p className="text-muted"><strong>{siteLabels.pairCheese}</strong> {cut.pairing}</p>
        <Allergens values={cut.allergens}/>
      </>}
    </div>
    <div className="ticket-stub flex flex-wrap items-center justify-between gap-2">
      <CutPrice price={cut.pricePer100gGbp}/><Availability available={cut.available}/>
    </div>
  </article>;
}

export function MeatLedgerRow({ cut }: { cut: CuredMeat }) {
  return <article id={cut.id} className="ledger-line ledger-row-hover grid gap-2 px-2 py-5 sm:grid-cols-[1.05fr_1.45fr_11.5rem] sm:gap-5 sm:px-3">
    <div>
      <p className="eyebrow mb-1">{cureStyles[cut.style]} · {cut.meat}</p>
      <h3>{cut.name}</h3>
      <p className="mt-2 font-mono text-xs text-muted">{cut.origin} · {cut.cureDuration} · {cut.sliceStyle}</p>
    </div>
    <div className="grid gap-1">
      <p>{cut.tastingNote}</p>
      <p className="text-muted"><strong>{siteLabels.pairMeat}</strong> {cut.pairing}</p>
      <Allergens values={cut.allergens}/>
    </div>
    <div className="flex flex-wrap items-start gap-2 sm:flex-col sm:items-end">
      <CutPrice price={cut.pricePer100gGbp}/><Availability available={cut.available}/>
    </div>
  </article>;
}
