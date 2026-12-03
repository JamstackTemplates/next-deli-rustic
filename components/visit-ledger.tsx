import { business, counterVisit } from '../content/business';
import { mapDirectionsUrl } from '../lib/maps';
import { postalAddress } from './deli-details';
import { GoogleMap } from './google-map';
import { TradeIcon } from './engraving';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

export function PhoneLink() {
  return business.phone ? <a className="text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>{business.phone}</a> : null;
}

export function AddressSummary() {
  return business.address ? <a className="inline-flex items-center gap-2 text-muted underline" href={mapDirectionsUrl(business.address)}>
    <TradeIcon name="Pin" className="size-4 shrink-0 text-ochre"/>{postalAddress}
  </a> : null;
}

export function HoursBadge() {
  return business.hours.length > 0 && <span className="stamp stamp-green"><TradeIcon name="Clock" className="size-3.5 shrink-0"/><OpenBadge hours={business.hours}/></span>;
}

export function HoursLedger() {
  if (!business.hours.length) return null;
  return <div>
    <h2 className="mb-2 text-2xl">{counterVisit.hours}</h2>
    <HoursBadge/>
    <table className="rule mt-3 w-full text-sm">
      <caption className="sr-only">{counterVisit.hours}</caption>
      <tbody>
        {business.hours.map(({ day, opens, closes }) => <tr key={day} className="ledger-line ledger-row-hover">
          <th scope="row" className="py-2 pr-2 text-left font-bold">{day}</th>
          <td className="py-2 pl-2 text-right font-mono text-xs">{opens && closes ? `${opens}–${closes}` : counterVisit.closed}</td>
        </tr>)}
      </tbody>
    </table>
    <TimeZoneNote/>
  </div>;
}

export function VisitAddress({ compact = false }: { compact?: boolean }) {
  if (!business.address) return null;
  return <div>
    <h2 className={compact ? 'mb-2.5 text-3xl' : 'mb-3 text-[clamp(1.85rem,4vw,3.6rem)]'}>{counterVisit.heading}</h2>
    {counterVisit.landmark && <p>{counterVisit.landmark}</p>}
    <address className="mt-2 flex items-center gap-2 not-italic"><TradeIcon name="Pin" className="size-4 shrink-0 text-ochre"/>{postalAddress}</address>
    <a className="text-link mt-2 inline-block" href={mapDirectionsUrl(business.address)}>{counterVisit.directions} <span aria-hidden="true">↗</span></a>
  </div>;
}

export function VisitMap() {
  return business.address ? <GoogleMap address={business.address} title={counterVisit.mapTitle}/> : null;
}
