import { useId, type ReactNode } from 'react';
import type { BoardShape } from '../content/platters';

const oat = '#e3c187', rind = '#ad6c32', cheese = '#efcf82', cream = '#efe1b8';
const wine = '#a05b4d', sage = '#858451', wood = '#b78958', shade = '#845b3d';

function Engraving({ viewBox, children, className }: { viewBox: string; children: ReactNode; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

function Grain({ paths }: { paths: string }) {
  return <path d={paths} strokeWidth="1" opacity=".62"/>;
}

function Rosemary() {
  return <g>
    <path d="M0 0C24-13 57-24 95-28" strokeWidth="2"/>
    <path fill={sage} d="M12-7Q15-24 26-31Q25-20 17-10Q34-9 39-4Q23-2 12-7ZM27-14Q33-33 44-37Q42-24 32-16Q50-15 54-10Q43-7 27-14ZM45-20Q53-39 65-42Q60-28 50-22Q69-25 77-17Q60-14 45-20ZM66-25Q74-42 87-43Q79-32 70-27Q87-29 94-22Q79-21 66-25ZM85-27Q96-39 108-35Q103-26 85-27Z"/>
  </g>;
}

function Cheddar() {
  return <g>
    <path fill={shade} d="M1 42v61c3 32 72 52 138 41l34-52V36Z"/>
    <path fill={rind} d="M1 41C4 6 88-11 151 9c23 7 42 22 42 35l-84 18 30 21C80 101 0 77 1 41Z"/>
    <path fill={cheese} d="m109 62 84-18v61l-84 20Z"/>
    <path fill={oat} d="m109 62 30 21v61l-30-19Z"/>
    <Grain paths="M9 45C18 16 85 1 133 15M16 50C26 25 85 10 141 21M25 55C35 34 89 22 156 30M42 61Q88 34 167 37M10 75v32m8-26v36m8-32v39m9-36v40m9-36v41m9-39v42m10-39v42m10-40v42m10-40v42m11-41v42M5 92q25 29 98 38M5 102q27 29 98 37m13-62 12 9m-12 5 12 9m-12 6 12 9m-11 6 12 10m-3-63 46-10m-17 23 28-7m-27 24 21-5m-34 20 29-7"/>
    <path d="M152 70l4 3m13-7 3 3m-17 20 5 1m-17 12 3 2m34-23 4 1" stroke={rind}/>
  </g>;
}

function SoftRound() {
  return <g>
    <path fill={oat} d="M0 28v24c1 27 100 27 104 0V28Z"/>
    <path fill={cream} d="M1 28C-2 12 20 1 50 0c36 0 58 13 54 29-3 29-101 27-103-1Z"/>
    <Grain paths="M8 23q7-12 27-15m8 0q20-4 37 5m-70 21q11 13 37 13m9 0q29 2 41-13M19 24l7 4 8-5 6 6 13-5 9 4 9-7 9 6 8-3m-61 11 12 4 10-5 10 5 8-6 7 2m-64 8v13m9-9v15m10-12v16m12-14v17m14-16v18m14-19v17m13-19v15m12-20v13"/>
  </g>;
}

function Wedge({ blue = false }: { blue?: boolean }) {
  return <g>
    <path fill={blue ? '#c7bd91' : cheese} d="M0 39 79 1q23 8 29 33v22l-79 13L0 59Z"/>
    <path fill={blue ? cream : oat} d="M0 39 79 1q23 8 29 33L29 49Z"/>
    <path d="m29 49 0 20"/>
    <Grain paths="m5 44 19 9m-19-2 20 9m10 4 66-12m-65 7 64-11m-57 5 55-10m-71-9 46-22m-36 27 52-21"/>
    {blue ? <path d="m43 25 9 2 6-3 7 1m6-13 6 5 9 2m-31 21 12-7 9 2 11-7m-45 24 8-1 7 3 11-4m7-6 7 3 8-3 6 1" stroke="#526958" strokeWidth="2.7"/> : <path d="m53 28 5 2m8-10 5 1m-1 15 3 1m9-12 5 1"/>}
  </g>;
}

function Curls() {
  return <g>
    <path fill={wine} d="M0 25C7 8 29-1 43 2c20 5-4 16 1 22 5 5 29-8 43-3 19 7 1 27-13 34-25 15-69 10-73-4-3-6 9-17 5-19Z"/>
    <path fill="#c3816c" d="M7 27C22 32 35 5 44 7c7 4-10 14-3 22 11 8 37-12 46-3s-10 23-20 29C36 71 2 52 11 44c6-6 22 4 35-2 10-5 12-12 2-10-14 2-19 20-36 8Z"/>
    <Grain paths="M13 24 34 11m-9 24 12-11m-20 26q14 12 39 4m-29-5 14 3 18-10m12-10-13 6m16-2 10-5m-4 11 7-7"/>
  </g>;
}

function OliveBowl() {
  return <g>
    <path fill="#ae8b69" d="M0 24q6 40 40 40t40-40Z"/>
    <ellipse cx="40" cy="24" rx="40" ry="18" fill={cream}/>
    <ellipse cx="40" cy="24" rx="33" ry="12" fill={shade}/>
    <g fill={sage}><ellipse cx="22" cy="23" rx="9" ry="6"/><ellipse cx="36" cy="18" rx="9" ry="7"/><ellipse cx="49" cy="25" rx="9" ry="6"/><ellipse cx="59" cy="18" rx="8" ry="6"/><ellipse cx="34" cy="28" rx="8" ry="6"/></g>
    <Grain paths="M6 37q33 22 69 0M11 44q29 20 58 0m-47 9q17 9 37 0M19 23l3-2m13-3 3-2m8 9 3-2m7-5 4-2"/>
  </g>;
}

function Wire() {
  return <g>
    <path d="M19 9 55 69 167 34 142 5" strokeWidth="2"/>
    <path fill={wood} d="M0 9c-3-6 5-9 15-9l37 4c9 1 8 11 0 12L10 14q-8 0-10-5Zm128-5q1-4 10-4l31 3q14 3 10 9-2 4-10 4l-32-4q-9-1-9-8Z"/>
    <Grain paths="M8 5l37 3m-33 2 32 2m91-8 34 4m-31 0 27 4"/>
  </g>;
}

function LooseTag() {
  return <g>
    <path d="M1 36Q13 11 26 18T40 9C45-5 64 2 56 16 51 25 33 23 26 17" stroke={rind} strokeWidth="2"/>
    <path d="m4 29 17 2 13 18-7 34-37-7 7-35Z" fill={oat}/>
    <circle cx="12" cy="40" r="4" fill={rind}/>
    <path d="m-6 67 33 7" strokeDasharray="2 4"/>
    <Grain paths="m4 52 19 4m-21 1 11 2"/>
  </g>;
}

export function HeroCounterScene({ className }: { className?: string }) {
  return <Engraving className={className} viewBox="0 0 560 420">
    <ellipse cx="281" cy="239" rx="243" ry="138" strokeDasharray="1 5" opacity=".36"/>
    <path d="M81 216c48-45 154-82 276-69 104 12 170 68 173 115v19c-2 51-105 85-255 83-100-2-218-31-229-66-5-15 5-26-17-29l-17-3c-14-3-11-26 5-30l46-7Z" fill={shade}/>
    <path d="M81 199c48-45 154-82 276-69 104 12 170 68 173 115 3 58-102 106-255 102-117-3-218-39-229-66-6-15 5-26-17-29l-17-3c-14-3-11-15 5-19l46-18Z" fill={wood}/>
    <ellipse cx="23" cy="238" rx="9" ry="4" fill={shade}/>
    <Grain paths="M54 268q41 36 156 54t251-24m-397-17q58 36 181 48t224-27M50 280q140 82 386 56m-378-44q101 69 335 55m-320-40q84 55 269 50M88 211q55-35 132-48m-99 37q42-24 95-29m-137 92q47 30 126 37m159-142q107 22 135 62m-131-54q77 15 113 52m-8 58q18-8 33-29m-48 48q38-14 58-45"/>
    <g transform="translate(272 73) rotate(10) scale(1.8)"><Rosemary/></g>
    <g transform="translate(108 103) rotate(-8) scale(1.25)"><Cheddar/></g>
    <g transform="translate(361 150) rotate(9) scale(1.13)"><SoftRound/></g>
    <g transform="translate(181 228) rotate(8)"><Wedge/></g>
    <g transform="translate(259 229) rotate(-16) scale(1.12)"><Wedge blue/></g>
    <g transform="translate(326 258) rotate(-14) scale(1.41)"><Curls/></g>
    <g transform="translate(425 252) rotate(22) scale(.74)"><Curls/></g>
    <g transform="translate(63 205) rotate(-10) scale(1.26)"><OliveBowl/></g>
    <g transform="translate(164 349) rotate(-8)"><Wire/></g>
    <g transform="translate(456 308) rotate(27)"><LooseTag/></g>
    <g transform="translate(86 340) rotate(-171) scale(.72)"><Rosemary/></g>
    <Grain paths="M111 94l8-8m6-3 9-6m16-7 8-3m237 59 11 3m8 3 9 4m47 22 5 5m-159 225 20-3m8-1 13-3m-257-5 10 3m7 2 15 4m344-41 9-6m6-5 8-7"/>
  </Engraving>;
}

export function CounterTagFrame() {
  return <Engraving className="tag-eyelet" viewBox="0 0 44 52">
    <g className="tag-peg">
      <circle cx="20" cy="4.5" r="3.6" fill="#c9954c" stroke="#5c3a14" strokeWidth="1.2"/>
      <circle cx="19" cy="3.6" r="1.1" fill="#f3d69c" stroke="none"/>
    </g>
    <circle cx="22" cy="39" r="8" fill="#b78343"/>
    <circle cx="22" cy="39" r="4" fill="#4d3628"/>
    <path stroke="#977342" strokeWidth="2.5" d="M21 40C12 28 10 5 20 3c10-2 16 17 7 24-7 5-11-9-4-12 5-2 10 5 14 5"/>
    <path d="M16 36l-3-5m13 15 5 3" opacity=".5"/>
  </Engraving>;
}

export function ChalkboardCornerFlourish({ className }: { className?: string }) {
  return <Engraving className={className} viewBox="0 0 152 102">
    <path d="M3 94V3h143M9 86V9h114M16 77V17h91"/>
    <path d="M25 74Q31 32 76 27M27 71Q45 68 61 42M27 69Q19 49 35 37"/>
    <path d="M33 60q-4-17 5-22 3 11-5 22Zm6-12q1-14 14-18-3 10-14 18Zm13-12q3-11 17-13-5 10-17 13ZM34 62q6-15 18-15-2 9-18 15Zm12-14q7-11 22-10-6 9-22 10Zm18-15q9-11 23-8-10 9-23 8Z" fill="currentColor" fillOpacity=".19"/>
    <path d="M91 49q13-9 26-32m-21 29q-4-8 0-12 4 3 2 9m3-4q8 1 11-4-4-3-10 1m3-4q-4-9 1-13 4 4 1 11m3-5q9 0 11-5-5-2-10 2m4-5q-1-7 5-11 3 5-5 11Z" fill="currentColor" fillOpacity=".19"/>
    <path d="M36 76q26-20 46-20l4 6q-16 13-45 19l-11 12q-7 5-9-1t15-16Z"/>
    <Grain paths="m43 76 33-16m-47 26 8-7m-12-46 5-10m58 17 10-5m-10 9 13-1m-13 5 11 3"/>
  </Engraving>;
}

export function PlatterBoardDiagram({ shape, generous = false, vegetarian = false }: { shape: BoardShape; generous?: boolean; vegetarian?: boolean }) {
  const board = {
    paddle: 'M83 32h180q37 0 37 38v37q0 38-37 38H83q-24 0-28-40l-28-3q-15-2-15-13t15-13l28-3q4-41 28-41Z',
    oval: 'M19 88C19 1 304 1 304 88S19 176 19 88Z',
    plank: 'M15 28h288l11 11v100l-11 11H15L4 139V39Z',
  }[shape];
  const clip = useId();
  return <Engraving className={'board board-' + shape} viewBox="0 0 320 177">
    <defs><clipPath id={clip}><path d={board}/></clipPath></defs>
    <path d={board} fill={shade} transform="translate(0 5)"/>
    <path d={board} fill={wood}/>
    <g clipPath={`url(#${clip})`}>
      <Grain paths="M0 43Q70 61 154 46T322 47M0 50Q80 74 173 51T322 51M0 113Q81 93 162 112T320 111M0 124Q76 107 167 123T320 121M0 134Q76 115 163 134T320 133M0 140Q76 123 163 141T320 140M40 69Q91 76 108 64T163 67m56 15q40-15 108-4"/>
      {shape === 'paddle' && <circle cx="28" cy="89" r="5" fill={shade}/>}
      <g transform="translate(68 52) rotate(-12) scale(.67)"><Wedge/></g>
      <g transform="translate(114 83) rotate(8) scale(.63)"><SoftRound/></g>
      <g transform="translate(169 42) rotate(14) scale(.64)"><Wedge blue/></g>
      <g transform="translate(202 75) rotate(-10) scale(.68)">{vegetarian ? <SoftRound/> : <Curls/>}</g>
      <g transform="translate(161 82) scale(.59)"><OliveBowl/></g>
      <path fill={wine} d="M244 53q7-18 11-17 2 10 12 13 11 15-7 20-21 3-16-16Zm12 4q6-10 13-7 13 7 7 16-15 10-20-9Z"/>
      <Grain paths="m249 58 7-13m-4 17 9-12m2 14 5-9m0 10 5-6"/>
      {(generous || shape === 'plank') && <><g transform="translate(29 85) scale(.53)"><Curls/></g><g transform="translate(242 96) scale(.52)"><SoftRound/></g></>}
      <g transform="translate(74 122) rotate(7) scale(.5)"><Rosemary/></g>
    </g>
  </Engraving>;
}

export function WaxPaperDivider({
  topColor = 'transparent',
  bottomColor = 'transparent',
}: {
  topColor?: string;
  bottomColor?: string;
} = {}) {
  const seamBg =
    topColor === bottomColor
      ? topColor
      : `linear-gradient(to bottom, ${topColor} 0%, ${topColor} 50%, ${bottomColor} 50%, ${bottomColor} 100%)`;
  return <div className="wax-seam" style={{ background: seamBg }} aria-hidden="true">
    <Engraving className="seam-mark" viewBox="0 0 96 58">
      <path d="M9 28 21 9 48 2l27 7 12 19-12 20-27 8-27-8Z" fill="var(--surface)"/>
      <path d="M14 28 24 13 48 7l24 6 10 15-10 16-24 6-24-6Z" strokeDasharray="2 3" opacity=".55"/>
      <path d="m27 42 27-23 15-5 4 5-15 14-16 3-10 10q-8 2-5-4Z" fill={oat}/>
      <g transform="translate(65 44) rotate(198) scale(.48)"><Rosemary/></g>
    </Engraving>
  </div>;
}

export function SectionEdge({
  variant = 'tear',
  topColor = 'transparent',
  bottomColor = 'var(--kraft)',
  strokeColor = 'var(--line-strong)',
  flip = false,
  overlap = 'top',
  className = '',
}: {
  variant?: 'tear' | 'serrated' | 'scallop' | 'chalk-frame';
  topColor?: string;
  bottomColor?: string;
  strokeColor?: string;
  flip?: boolean;
  overlap?: 'top' | 'bottom' | 'none';
  className?: string;
}) {
  const overlapClass =
    overlap === 'top'
      ? variant === 'chalk-frame'
        ? '-mt-5 md:-mt-6 relative z-10'
        : variant === 'serrated'
          ? '-mt-3.5 relative z-10'
          : variant === 'scallop'
            ? '-mt-4 relative z-10'
            : '-mt-5 relative z-10'
      : overlap === 'bottom'
        ? variant === 'chalk-frame'
          ? '-mb-5 md:-mb-6 relative z-10'
          : '-mb-4 relative z-10'
        : '';

  if (variant === 'chalk-frame') {
    return (
      <div
        aria-hidden="true"
        className={`section-edge h-5 md:h-6 ${overlapClass} ${className}`}
        style={{ backgroundColor: topColor }}
      >
        <svg viewBox="0 0 1440 24" preserveAspectRatio="none" className={flip ? 'rotate-180' : ''}>
          <path
            d="M0 10 Q180 4 360 10 T720 10 T1080 10 T1440 10 L1440 24 L0 24 Z"
            fill={bottomColor}
          />
          <path
            d="M0 7 Q180 1 360 7 T720 7 T1080 7 T1440 7"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M0 12 Q180 6 360 12 T720 12 T1080 12 T1440 12"
            fill="none"
            stroke="var(--brass-soft)"
            strokeWidth="1"
            strokeOpacity=".65"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'scallop') {
    const patternId = useId();
    return (
      <div
        aria-hidden="true"
        className={`section-edge h-4 ${overlapClass} ${className}`}
        style={{ backgroundColor: topColor }}
      >
        <svg viewBox="0 0 1440 18" preserveAspectRatio="none" className={flip ? 'rotate-180' : ''}>
          <defs>
            <pattern id={patternId} width="36" height="18" patternUnits="userSpaceOnUse">
              <path d="M0 18 L0 8 Q18 18 36 8 L36 18 Z" fill={bottomColor} />
              <path d="M0 8 Q18 18 36 8" fill="none" stroke={strokeColor} strokeWidth="1.3" />
              <circle cx="18" cy="14.5" r="1.2" fill="var(--brass)" opacity=".65" />
            </pattern>
          </defs>
          <rect width="1440" height="18" fill={`url(#${patternId})`} />
        </svg>
      </div>
    );
  }

  if (variant === 'serrated') {
    const patternId = useId();
    return (
      <div
        aria-hidden="true"
        className={`section-edge h-3.5 ${overlapClass} ${className}`}
        style={{ backgroundColor: topColor }}
      >
        <svg viewBox="0 0 1440 14" preserveAspectRatio="none" className={flip ? 'rotate-180' : ''}>
          <defs>
            <pattern id={patternId} width="24" height="14" patternUnits="userSpaceOnUse">
              <path d="M0 14 L0 6 L6 11 L12 5 L18 11 L24 6 L24 14 Z" fill={bottomColor} />
              <path d="M0 6 L6 11 L12 5 L18 11 L24 6" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="1440" height="14" fill={`url(#${patternId})`} />
        </svg>
      </div>
    );
  }

  // Default: organic deckled/torn butcher's wax paper edge
  const tearPath =
    'M0 12 L42 7 L86 15 L138 6 L192 14 L244 8 L302 16 L356 6 L418 13 L472 7 L534 15 L590 6 L652 14 L710 8 L768 15 L828 5 L886 14 L946 8 L1004 16 L1068 6 L1126 14 L1184 7 L1246 15 L1308 6 L1366 13 L1412 8 L1440 12';
  return (
    <div
      aria-hidden="true"
      className={`section-edge h-5 ${overlapClass} ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg viewBox="0 0 1440 22" preserveAspectRatio="none" className={flip ? 'rotate-180' : ''}>
        <path d={`${tearPath} L1440 22 L0 22 Z`} fill={bottomColor} />
        <path d={tearPath} fill="none" stroke={strokeColor} strokeWidth="1.4" />
      </svg>
    </div>
  );
}

export function LarderWatermark({
  variant,
  className = '',
}: {
  variant: 'wheel' | 'botanical' | 'scale';
  className?: string;
}) {
  if (variant === 'botanical') {
    return (
      <Engraving viewBox="0 0 260 220" className={`larder-watermark ${className}`}>
        <path d="M22 198C62 152 126 96 232 42" strokeWidth="2.2" />
        <path d="M58 162q-8-34 14-50 4 24-14 50Zm24-24q2-34 28-44-6 24-28 44Zm34-26q8-32 34-36-10 22-34 36Zm38-24q12-28 38-28-14 20-38 28Zm40-20q14-22 36-18-16 14-36 18Z" />
        <path d="M64 158q26-10 46 6-22 12-46-6Zm30-26q28-10 48 4-24 14-48-4Zm36-26q28-8 46 6-24 12-46-6Zm38-22q24-6 40 6-20 10-40-6Z" />
        <path d="M18 140q42-48 118-88" strokeDasharray="3 6" />
        <circle cx="152" cy="146" r="14" />
        <circle cx="152" cy="146" r="9" strokeDasharray="2 3" />
        <ellipse cx="196" cy="128" rx="16" ry="10" transform="rotate(-18 196 128)" />
        <ellipse cx="178" cy="166" rx="14" ry="9" transform="rotate(14 178 166)" />
      </Engraving>
    );
  }

  if (variant === 'scale') {
    return (
      <Engraving viewBox="0 0 240 220" className={`larder-watermark ${className}`}>
        <path d="M120 26v154M72 180h96M88 180q32-18 64 0" strokeWidth="2" />
        <path d="M44 64q76-22 152 0" strokeWidth="2" />
        <circle cx="120" cy="54" r="10" />
        <path d="M52 66 28 128h48Zm136 0-24 62h48Z" />
        <path d="M24 128q28 24 56 0m80 0q28 24 56 0" strokeWidth="2" />
        <circle cx="120" cy="112" r="76" strokeDasharray="3 6" />
      </Engraving>
    );
  }

  // Default: 'wheel' — oversized clothbound cheese wheel & crossed cheese knives line engraving
  return (
    <Engraving viewBox="0 0 280 240" className={`larder-watermark ${className}`}>
      <ellipse cx="140" cy="122" rx="108" ry="62" strokeWidth="1.8" />
      <ellipse cx="140" cy="122" rx="92" ry="50" strokeDasharray="4 5" />
      <path d="M32 122v36c0 34 48 62 108 62s108-28 108-62v-36" strokeWidth="1.8" />
      <path d="M140 122 216 74v46l-76 48Z" />
      <path d="M46 138v28m18-20v32m20-26v34m22-30v36m24-32v36m76-30v34m20-40v32" strokeWidth="1.2" />
      <path d="M46 44 234 196M234 44 46 196" strokeDasharray="2 6" opacity=".55" />
    </Engraving>
  );
}

export function PlatePins() {
  return (
    <>
      <span className="plate-pin top-2 left-2" aria-hidden="true" />
      <span className="plate-pin top-2 right-2" aria-hidden="true" />
      <span className="plate-pin bottom-2 left-2" aria-hidden="true" />
      <span className="plate-pin right-2 bottom-2" aria-hidden="true" />
    </>
  );
}

const icons = {
  Cow: 'M5 6 2 3v5l4 3 1 8 5 2 5-2 1-8 4-3V3l-3 3-4 1H9ZM8 16h8m-6 2h.1m4 0h.1M9 11h.1m6 0h.1',
  Sheep: 'M6 8C2 5 8 2 10 5c2-5 6-2 6 0 4-3 8 2 3 5l-3 3v5l-4 4-4-4v-5L4 9l2-1Zm3 5h.1m6 0h.1m-5 5h4',
  Goat: 'M7 8C1 5 7 1 6 2l4 5h4l4-5c-1-1 5 3-1 6l4 1-3 4-2 6-4 3-4-3-2-6-3-4Zm2 5h.1m6 0h.1m-5 4h4',
  Salami: 'M12 2c-6 6 6 6 0 0Zm0 4c-1 3-8 4-8 10 0 8 16 6 16-2 0-4-6-4-8-8ZM6 14l7-4m-8 8 12-6M7 21l10-5',
  Leaf: 'M4 19C3 7 18 7 21 3c1 11-7 19-17 16Zm-2 3L16 9m-8 8 1-5m2 3 5-1',
  Clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2M4 12h2m12 0h2m-8 6v2',
  Platter: 'M3 13a9 6 0 1 1 18 0 9 6 0 1 1-18 0Zm-2 0a11 8 0 1 1 22 0 11 8 0 1 1-22 0Zm6 2 4-5 6 5Z',
  Pin: 'M12 23S3 14 3 10a9 9 0 1 1 18 0c0 4-9 13-9 13Zm4-13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  Mail: 'M2 5h20v14H2Zm1 1 9 8 9-8M3 18l6-6m12 6-6-6',
};
export function TradeIcon({ name, className = 'size-5 shrink-0' }: { name: keyof typeof icons; className?: string }) {
  return <Engraving className={className} viewBox="0 0 24 24"><path d={icons[name]}/></Engraving>;
}

export function NotFoundClocheArt() {
  return <Engraving className="cloche" viewBox="0 0 480 342">
    <ellipse cx="236" cy="265" rx="198" ry="41" fill={shade}/>
    <ellipse cx="236" cy="253" rx="198" ry="41" fill={wood}/>
    <ellipse cx="236" cy="248" rx="173" ry="28" strokeDasharray="36 2 4 3"/>
    <path fill="#c6c4a5" fillOpacity=".27" d="M77 171C68 114 105 45 174 34S309 57 331 125c9 28-235 77-254 46Z"/>
    <ellipse cx="204" cy="151" rx="129" ry="23" transform="rotate(-10 204 151)" fill="#a7a68c" fillOpacity=".26"/>
    <path d="m165 37-2-9c-13-1-13-15 1-18 17-4 23 9 13 16l2 8" fill={oat}/>
    <Grain paths="M90 149q2-55 49-89m-38 75q7-32 30-57m-21 54q4-16 15-32m169-12q18 17 24 38m-30-34q14 16 17 34m-230 145q80 27 181 21m-162-11q109 30 236 7m43-15 29-11m-33 20 27-7"/>
    <path fill={cheese} d="m156 243 5-6 6 4-4 5Zm40-11 3-5 7 3-5 4Zm39 22 3-5 8 4-6 4Zm-51 9 4-5 5 1-2 5Z"/>
    <g transform="translate(258 228) rotate(-14) scale(.65)"><Wire/></g>
    <g transform="translate(80 236) rotate(50) scale(.72)"><LooseTag/></g>
  </Engraving>;
}
