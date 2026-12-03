import type { ReactNode } from 'react';
import { ChalkboardCornerFlourish, HeroCounterScene, LarderWatermark, PlatePins } from './engraving';

export function ScenePlate({ className = '' }: { className?: string }) {
  return <div className={`plate-mount ${className}`} aria-hidden="true">
    <div className="hero-plate">
      <PlatePins />
      <ChalkboardCornerFlourish className="plate-corner top-3 left-3"/>
      <ChalkboardCornerFlourish className="plate-corner right-3 bottom-3 rotate-180"/>
      <HeroCounterScene className="relative w-full"/>
    </div>
  </div>;
}

function HeroStage({ children }: { children: ReactNode }) {
  return <section className="hero-stage">
    <LarderWatermark variant="wheel" className="-top-8 -right-12 hidden w-72 md:block md:w-[26rem]" />
    <LarderWatermark variant="botanical" className="-bottom-14 -left-10 hidden w-64 lg:block" />
    <div className="wrap relative grid items-center gap-5 pt-6 pb-11 lg:grid-cols-[7fr_5fr] lg:gap-10 lg:pt-14 lg:pb-18">
      <div className="min-w-0">{children}</div>
      <ScenePlate/>
    </div>
  </section>;
}

function Heading({ children }: { children: string }) {
  const split = Array.from(children.matchAll(/[,!?.](?=\s+\S)/g)).at(-1)?.index;
  return <h1 className="hero-title mt-3 wrap-anywhere">{split === undefined ? children : <>
    {children.slice(0, split + 1)} <em>{children.slice(split + 1).trim()}</em>
  </>}</h1>;
}

function Introduction({ children }: { children: string }) {
  return <p className="mt-3 max-w-[46ch] text-base text-muted lg:mt-5 lg:text-xl">{children}</p>;
}

export const Hero = Object.assign(HeroStage, { Heading, Introduction });
