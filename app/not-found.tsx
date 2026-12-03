import { ChalkboardCornerFlourish, LarderWatermark, NotFoundClocheArt, PlatePins } from '../components/engraving';
import { SiteLink } from '../components/site-link';
import { labels, navigation } from '../content/labels';

export default function NotFound() {
  return <div className="wax-paper relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-22">
    <LarderWatermark variant="botanical" className="-right-10 -bottom-10 hidden w-80 lg:block" />
    <section className="wrap order-docket relative grid items-center gap-7 p-6 pt-8 md:grid-cols-[1fr_.92fr] md:gap-10 md:p-11">
      <div className="plate-mount">
        <div className="hero-plate">
          <PlatePins />
          <ChalkboardCornerFlourish className="plate-corner top-3 left-3"/>
          <ChalkboardCornerFlourish className="plate-corner right-3 bottom-3 rotate-180"/>
          <NotFoundClocheArt/>
        </div>
      </div>
      <div>
        <p className="stamp">Page 404</p>
        <h1 className="hero-title mt-3 text-[clamp(2.5rem,5vw,4.8rem)]">That wedge has already been cut</h1>
        <p className="mt-4 text-muted">The page you were looking for has gone. There’s still plenty on the counter.</p>
        <div className="rule mt-6 flex flex-wrap items-center gap-4 pt-5 text-sm">
          <SiteLink className="button" href="/">{labels.home}</SiteLink>
          {[navigation[0], navigation[1], navigation[3]].map(link => <SiteLink key={link.href} className="text-link" href={link.href}>{link.label}</SiteLink>)}
        </div>
      </div>
    </section>
  </div>;
}
