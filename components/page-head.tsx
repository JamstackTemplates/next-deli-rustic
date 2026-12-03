import type { ReactNode } from 'react';
import { ChalkboardCornerFlourish, LarderWatermark, SectionEdge, TradeIcon } from './engraving';

export function PageHead({ eyebrow, title, children, motif, bottomColor = 'var(--bg)', edge = true }: {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  motif: 'Salami' | 'Platter' | 'Leaf' | 'Mail';
  bottomColor?: string;
  edge?: boolean;
}) {
  return <header className="page-head">
    <LarderWatermark variant={motif === 'Leaf' ? 'botanical' : motif === 'Mail' ? 'scale' : 'wheel'} className="top-1/2 right-4 hidden w-64 -translate-y-1/2 md:block" />
    <div className={`wrap relative grid gap-5 pt-11 md:grid-cols-[1fr_10.5rem] md:items-center md:pt-14 ${edge ? 'pb-11 md:pb-14' : 'pb-12 md:pb-16'}`}>
      <div>
        {eyebrow && <p className="eyebrow eyebrow-rule">{eyebrow}</p>}
        <h1 className="mt-2.5 max-w-[22ch] text-[clamp(2.65rem,6vw,5.5rem)] tracking-[-.05em]">{title}</h1>
        {children && <div className="mt-4 max-w-[54ch] text-lg text-muted">{children}</div>}
      </div>
      <div className="relative hidden aspect-square items-center justify-center text-ochre md:grid" aria-hidden="true">
        <ChalkboardCornerFlourish className="absolute -top-2 -left-2 w-20 opacity-85" />
        <div className="trade-seal size-28">
          <TradeIcon name={motif} className="size-12 text-ochre" />
        </div>
        <ChalkboardCornerFlourish className="absolute -right-2 -bottom-2 w-20 rotate-180 opacity-85" />
      </div>
    </div>
    {edge && <SectionEdge variant="serrated" topColor="transparent" bottomColor={bottomColor} overlap="top" />}
  </header>;
}
