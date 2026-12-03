import { labels } from '../content/labels';
import { type Platter } from '../content/platters';
import { boardPrice } from '../lib/food-format';
import { PlatterBoardDiagram, TradeIcon } from './engraving';

export function PlatterIllustration({ platter }: { platter: Platter }) {
  return <PlatterBoardDiagram shape={platter.boardShape} generous={platter.servesMax >= 12} vegetarian={platter.dietary === labels.vegetarian}/>;
}

export function PlatterFacts({ platter, showPrice = true }: { platter: Platter; showPrice?: boolean }) {
  return <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-xs text-muted">
    <span className="inline-flex items-center gap-1"><TradeIcon name="Platter" className="size-4"/> Serves {platter.servesMin}–{platter.servesMax}</span>
    <span className="inline-flex items-center gap-1"><TradeIcon name="Clock" className="size-4"/> {platter.leadTimeHours}h notice</span>
    {showPrice && <strong className="text-sm font-semibold text-accent-ink">{boardPrice(platter.priceGbp)}</strong>}
  </p>;
}
