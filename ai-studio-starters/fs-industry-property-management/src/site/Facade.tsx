// Line drawing of a three-bay Brooklyn brownstone: cornice, two upper floors, the parlor
// floor with its arched door, the stoop and its railings, and the garden level below.
const BAYS = [95, 210, 325] as const;
const W = 56;

function Window({ cx, top, h, arched = false }: { cx: number; top: number; h: number; arched?: boolean }) {
  const x = cx - W / 2;
  const mid = top + h / 2;
  return (
    <g>
      {/* lintel */}
      <rect x={x - 7} y={top - 13} width={W + 14} height={9} className="fx-stone" />
      {arched ? (
        <path d={`M${x} ${top + h} V${top + 16} Q${cx} ${top - 6} ${x + W} ${top + 16} V${top + h} Z`} className="fx-glass" />
      ) : (
        <rect x={x} y={top} width={W} height={h} className="fx-glass" />
      )}
      <line x1={x} y1={mid} x2={x + W} y2={mid} />
      <line x1={cx} y1={arched ? top + 6 : top} x2={cx} y2={top + h} className="fx-thin" />
      {/* sill */}
      <rect x={x - 5} y={top + h} width={W + 10} height={6} className="fx-stone" />
    </g>
  );
}

export default function Facade() {
  return (
    <svg className="hr-facade" viewBox="0 0 420 560" role="img" aria-labelledby="facade-title">
      <title id="facade-title">Line drawing of a three-story brownstone with a stoop and iron railings</title>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {/* body */}
        <rect x="40" y="78" width="340" height="442" className="fx-body" />
        {/* cornice */}
        <rect x="24" y="34" width="372" height="14" className="fx-dark" />
        <rect x="34" y="48" width="352" height="24" />
        {[40, 125, 210, 295, 368].map((x) => (
          <path key={x} d={`M${x} 48 h12 v30 q-6 6 -12 0 Z`} className="fx-stone" />
        ))}
        {Array.from({ length: 33 }, (_, i) => (
          <rect key={i} x={44 + i * 10.4} y="72" width="5.6" height="6" className="fx-dark" />
        ))}

        {/* top floor */}
        {BAYS.map((cx) => (
          <Window key={`t${cx}`} cx={cx} top={110} h={62} />
        ))}
        {/* third floor */}
        {BAYS.map((cx) => (
          <Window key={`m${cx}`} cx={cx} top={212} h={72} />
        ))}
        {/* string course above parlor */}
        <line x1="40" y1="304" x2="380" y2="304" />
        <line x1="40" y1="309" x2="380" y2="309" className="fx-thin" />

        {/* parlor floor: door bay + two tall windows */}
        <path d="M56 318 h78 l-8 -10 h-62 Z" className="fx-stone" />
        <path d="M66 412 V352 Q95 318 124 352 V412 Z" className="fx-door" />
        <line x1="95" y1="340" x2="95" y2="412" className="fx-thin" />
        <path d="M72 352 Q95 328 118 352" className="fx-thin" />
        <circle cx="88" cy="384" r="2.2" className="fx-dark" />
        <circle cx="102" cy="384" r="2.2" className="fx-dark" />
        <Window cx={BAYS[1]} top={330} h={80} arched />
        <Window cx={BAYS[2]} top={330} h={80} arched />

        {/* water table */}
        <line x1="40" y1="420" x2="380" y2="420" />

        {/* garden level windows with grilles */}
        {[BAYS[1], BAYS[2]].map((cx) => (
          <g key={`g${cx}`}>
            <rect x={cx - 26} y={440} width={52} height={50} className="fx-glass" />
            {[-18, -9, 0, 9, 18].map((d) => (
              <line key={d} x1={cx + d} y1={436} x2={cx + d} y2={494} className="fx-iron" />
            ))}
            <line x1={cx - 30} y1={448} x2={cx + 30} y2={448} className="fx-iron" />
          </g>
        ))}

        {/* stoop: treads widening toward the sidewalk */}
        {Array.from({ length: 8 }, (_, i) => {
          const y = 420 + i * 13;
          const spread = 8 + i * 5;
          return <rect key={i} x={60 - spread} y={y} width={70 + spread * 2} height={13} className="fx-stone" />;
        })}
        {/* stoop railings */}
        <path d="M58 404 L14 528" className="fx-iron fx-heavy" />
        <path d="M132 404 L176 528" className="fx-iron fx-heavy" />
        {Array.from({ length: 7 }, (_, i) => {
          const t = (i + 1) / 8;
          return (
            <g key={i}>
              <line x1={58 - 44 * t} y1={404 + 124 * t} x2={58 - 44 * t} y2={404 + 124 * t + 16} className="fx-iron" />
              <line x1={132 + 44 * t} y1={404 + 124 * t} x2={132 + 44 * t} y2={404 + 124 * t + 16} className="fx-iron" />
            </g>
          );
        })}
        <circle cx="14" cy="526" r="5" className="fx-iron fx-dark" />
        <circle cx="176" cy="526" r="5" className="fx-iron fx-dark" />

        {/* areaway fence */}
        <line x1="186" y1="506" x2="396" y2="506" className="fx-iron" />
        {Array.from({ length: 22 }, (_, i) => (
          <g key={i}>
            <line x1={190 + i * 9.6} y1={500} x2={190 + i * 9.6} y2={530} className="fx-iron" />
            <path d={`M${187.5 + i * 9.6} 501 l2.5 -6 l2.5 6`} className="fx-iron" />
          </g>
        ))}

        {/* sidewalk */}
        <line x1="0" y1="531" x2="420" y2="531" className="fx-heavy" />
        <line x1="0" y1="546" x2="420" y2="546" className="fx-thin" />
        {/* a young street tree at the curb */}
        <line x1="404" y1="531" x2="404" y2="440" />
        <path d="M404 470 q-18 -14 -10 -40 q6 -26 22 -12 q18 -6 10 22 q8 22 -22 30" className="fx-leaf" />
      </g>
    </svg>
  );
}
