// Original line illustrations for the template. Plain SVG: recolor through theme.css
// (stroke uses currentColor, the accent uses var(--hl)). Hand lettering uses the Caveat font.
import { BRAND, OFFER, money } from "@/brand";
import { SKILLS } from "./content";

const hand = { fontFamily: "var(--font-hand)", fontWeight: 600 } as const;

/** Before/after: guessing an email vs picking the sequence that fits. */
export function BeforeAfter() {
  return (
    <div
      className="ba"
      role="img"
      aria-label="Before: guess an email, send it, hear nothing, guess again. After: start with what's happening, pick the sequence that fits, write it with Claude."
    >
      <svg className="ba-card ba-old" viewBox="0 0 400 470" aria-hidden="true">
        <path
          d="M14 18 L386 10 L392 452 L10 460 Z"
          fill="var(--card)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M60 64 C120 58 220 60 300 66"
          stroke="var(--hl)"
          strokeWidth="26"
          strokeLinecap="round"
          opacity=".9"
        />
        <text x="66" y="80" style={hand} fontSize="46">
          Before
        </text>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="70" y="128" width="78" height="54" rx="6" />
          <path d="M72 132 L109 160 L146 132" />
          <path d="M110 196 L110 232 M100 222 L110 234 L120 222" />
          <path d="M110 300 L110 336 M100 326 L110 338 L120 326" />
          <path d="M56 382 C96 352 126 412 160 380 C186 356 150 330 128 356 C104 386 160 410 176 378" />
          <path d="M60 400 C30 330 30 220 62 150 M52 162 L62 148 L74 160" />
        </g>
        <text x="170" y="166" style={hand} fontSize="34">
          Guess an email
        </text>
        <text x="96" y="280" style={hand} fontSize="34">
          Send it
        </text>
        <text x="198" y="396" style={hand} fontSize="34">
          Hear nothing.
        </text>
        <text x="198" y="430" style={hand} fontSize="34">
          Guess again.
        </text>
      </svg>
      <svg className="ba-card ba-new" viewBox="0 0 400 470" aria-hidden="true">
        <path
          d="M10 12 L390 18 L386 458 L16 452 Z"
          fill="var(--card)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M70 64 C140 58 230 62 318 68"
          stroke="var(--hl)"
          strokeWidth="26"
          strokeLinecap="round"
          opacity=".9"
        />
        <text x="76" y="80" style={hand} fontSize="46">
          After
        </text>
        <path d="M86 118 L316 114 L318 172 L84 176 Z" fill="var(--hl)" opacity=".55" />
        <path
          d="M86 118 L316 114 L318 172 L84 176 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text x="104" y="156" style={hand} fontSize="32">
          What's happening?
        </text>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M200 188 L200 222 M190 212 L200 224 L210 212" />
          <path d="M200 270 L200 304 M190 294 L200 306 L210 294" />
          <rect x="126" y="322" width="96" height="66" rx="7" />
          <path d="M128 326 L174 360 L220 326" />
          <rect x="140" y="312" width="96" height="66" rx="7" fill="var(--card)" />
          <path d="M142 316 L188 350 L234 316" />
          <path d="M262 352 L280 372 L316 330" strokeWidth="5" />
        </g>
        <text x="84" y="258" style={hand} fontSize="34">
          Pick the sequence
        </text>
        <text x="96" y="428" style={hand} fontSize="34">
          Write it with Claude
        </text>
      </svg>
    </div>
  );
}

/** The product box: a file tray of skill cards with tabbed dividers, lid standing behind. */
export function ShelfBox() {
  const labels = SKILLS.map((s) => s.short)
    .filter((l) => l.length <= 8)
    .slice(0, 4);
  return (
    <svg
      className="shelfbox"
      viewBox="12 52 440 300"
      role="img"
      aria-label={`${BRAND.product}: a box of skill cards with tabbed dividers`}
    >
      <rect x="0" y="0" width="460" height="380" fill="var(--paper-deep)" />
      <ellipse cx="230" cy="334" rx="200" ry="16" fill="#000" opacity=".13" />
      <g>
        <path d="M428 52 L444 62 L444 300 L428 296 Z" fill="#2b2925" />
        <rect x="300" y="52" width="128" height="244" rx="6" fill="var(--ink)" />
        <text fontFamily="var(--font-display)" fontWeight="900" fontSize="21" fill="var(--hl)">
          <tspan x="314" y="92">
            THE
          </tspan>
          <tspan x="314" y="116">
            SEQUENCE
          </tspan>
          <tspan x="314" y="140">
            SHELF
          </tspan>
        </text>
        <path d="M314 156 H364" stroke="var(--hl)" strokeWidth="3" />
        <text
          x="314"
          y="178"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fill="#cfc8ba"
          letterSpacing="1.2"
        >
          {`${OFFER.skillCount} CLAUDE SKILLS`}
        </text>
      </g>
      {labels.map((l, i) => {
        const y = 128 + i * 14;
        const tx = 48 + i * 62;
        return (
          <g key={l}>
            <path
              d={`M${tx} ${y} V${y - 18} Q${tx} ${y - 26} ${tx + 8} ${y - 26} H${tx + 52} Q${tx + 60} ${y - 26} ${tx + 60} ${y - 18} V${y}`}
              fill={i === labels.length - 1 ? "var(--hl)" : "var(--card)"}
              stroke="var(--ink)"
              strokeWidth="2.5"
            />
            <text
              x={tx + 30}
              y={y - 8}
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontWeight="800"
              fontSize="11.5"
              fill="var(--ink)"
            >
              {l}
            </text>
            <rect
              x="40"
              y={y}
              width="252"
              height="140"
              rx="8"
              fill="var(--card)"
              stroke="var(--ink)"
              strokeWidth="2.5"
            />
          </g>
        );
      })}
      <path
        d="M68 196 H210 M68 210 H180"
        stroke="var(--muted)"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".55"
      />
      <path d="M26 238 L306 238 L298 322 L34 322 Z" fill="var(--ink)" />
      <path d="M26 238 L306 238" stroke="#4a463f" strokeWidth="4" />
      <text
        x="166"
        y="292"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="12"
        fill="var(--hl)"
        letterSpacing="2"
      >
        {`${OFFER.skillCount} SKILLS + ${OFFER.bonusCount} BONUS`}
      </text>
    </svg>
  );
}

/** A fanned stack of skill files. */
export function FileStack() {
  return (
    <svg className="filestack" viewBox="0 0 220 200" aria-hidden="true">
      {[3, 2, 1, 0].map((i) => (
        <g
          key={i}
          transform={`translate(${40 + i * 12} ${18 + i * 4}) rotate(${-8 + i * 5} 60 80)`}
        >
          <path
            d="M0 0 H90 L120 30 V160 H0 Z"
            fill="var(--card)"
            stroke="var(--ink)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M90 0 V30 H120"
            fill="var(--hl)"
            stroke="var(--ink)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {i === 0 && (
            <>
              <text
                x="12"
                y="56"
                fontFamily="var(--font-mono)"
                fontWeight="500"
                fontSize="17"
                fill="var(--ink)"
              >
                SKILL.md
              </text>
              <path
                d="M12 78 H96 M12 94 H88 M12 110 H100 M12 126 H70"
                stroke="var(--muted)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M88 140 L96 148 L110 132"
                stroke="var(--ink)"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

/** An envelope jammed into a slot that's the wrong shape. */
export function WrongSlot() {
  return (
    <svg
      className="wrongslot"
      viewBox="0 0 300 300"
      role="img"
      aria-label="An envelope labelled Your email jammed halfway into a slot that's the wrong shape."
    >
      <g className="ws-shake">
        <rect x="40" y="150" width="220" height="120" rx="14" fill="var(--ink)" />
        <rect x="112" y="176" width="76" height="16" rx="8" fill="#000" />
        <g transform="rotate(-14 150 150)">
          <rect
            x="88"
            y="66"
            width="124"
            height="96"
            rx="8"
            fill="var(--hl)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <path
            d="M90 70 L150 116 L210 70"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text
            x="150"
            y="146"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontWeight="800"
            fontSize="15"
            fill="var(--ink)"
          >
            Your email
          </text>
        </g>
      </g>
      <path
        d="M150 14 V48 M138 36 L150 50 L162 36"
        stroke="var(--ink)"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Price tag: founding price, then the later price. */
export function PriceTag() {
  return (
    <svg
      className="pricetag"
      viewBox="0 0 260 200"
      role="img"
      aria-label={`A price tag that reads ${money(OFFER.price)}, then ${money(OFFER.laterPrice)}.`}
    >
      <g transform="rotate(-9 130 100)">
        <path
          d="M60 40 H228 V160 H60 L16 100 Z"
          fill="var(--hl)"
          stroke="var(--ink)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="100" r="9" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
        <text
          x="146"
          y="104"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="900"
          fontSize="58"
          fill="var(--ink)"
        >
          {money(OFFER.price)}
        </text>
        <text
          x="146"
          y="138"
          textAnchor="middle"
          fontFamily="var(--font-hand)"
          fontWeight="600"
          fontSize="28"
          fill="var(--ink)"
        >{`then ${money(OFFER.laterPrice)}`}</text>
      </g>
      <path
        d="M40 98 C20 60 30 20 70 8"
        stroke="var(--ink)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Old way: a stack of courses. New way: one skill to one written sequence. */
export function OldWayArt() {
  return (
    <svg viewBox="0 0 160 96" className="cmp-art" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${34 - i * 4} ${6 + i * 28})`}>
          <rect
            width={92 + i * 8}
            height="24"
            rx="5"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <text
            x={(92 + i * 8) / 2}
            y="16.5"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontWeight="700"
            fontSize="11"
            fill="currentColor"
          >
            Template pack
          </text>
        </g>
      ))}
    </svg>
  );
}
export function NewWayArt() {
  return (
    <svg viewBox="0 0 200 96" className="cmp-art" aria-hidden="true">
      <rect
        x="10"
        y="14"
        width="66"
        height="66"
        rx="10"
        fill="var(--hl)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      <path
        d="M26 34 L43 48 L60 34 M26 34 H60 V64 H26 Z"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x="43"
        y="76"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="9"
        fill="var(--ink)"
      >
        skill
      </text>
      <path
        d="M90 47 H118 M110 39 L119 47 L110 55"
        stroke="var(--ink)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <rect
        x="130"
        y="8"
        width="60"
        height="78"
        rx="6"
        fill="var(--card)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      <path
        d="M140 24 H178 M140 36 H172 M140 48 H178 M140 60 H166"
        stroke="var(--muted)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect
        x="140"
        y="68"
        width="30"
        height="9"
        rx="4"
        fill="var(--hl)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Step icons for "How a skill works". */
export function StepArt({ n }: { n: number }) {
  if (n === 0)
    return (
      <svg viewBox="0 0 120 90" className="step-art" aria-hidden="true">
        <rect
          x="2"
          y="18"
          width="74"
          height="58"
          rx="10"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="3"
        />
        <text
          x="39"
          y="52"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="14"
          fill="var(--ink)"
        >
          Claude
        </text>
        <g transform="translate(76 6) rotate(10)">
          <path
            d="M0 0 H26 L38 12 V50 H0 Z"
            fill="var(--hl)"
            stroke="var(--ink)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text
            x="19"
            y="34"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="9"
            fill="var(--ink)"
          >
            skill
          </text>
        </g>
      </svg>
    );
  if (n === 1)
    return (
      <svg viewBox="0 0 120 90" className="step-art" aria-hidden="true">
        <path
          d="M10 12 H76 V54 H34 L20 68 V54 H10 Z"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text
          x="43"
          y="42"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="900"
          fontSize="26"
          fill="var(--ink)"
        >
          ?
        </text>
        <path
          d="M52 34 H110 V74 H100 V86 L86 74 H52 Z"
          fill="var(--hl)"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M64 50 H98 M64 60 H90" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 90" className="step-art" aria-hidden="true">
      <rect
        x="10"
        y="10"
        width="58"
        height="72"
        rx="6"
        fill="var(--card)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      <path
        d="M20 26 H58 M20 38 H52 M20 50 H58 M20 62 H44"
        stroke="var(--muted)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M74 46 H92 M86 40 L93 46 L86 52"
        stroke="var(--ink)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <rect
        x="96"
        y="22"
        width="18"
        height="48"
        rx="4"
        fill="var(--hl)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
    </svg>
  );
}

/** Placeholder portrait: swap for a real photo (see README). */
export function PortraitPlaceholder() {
  return (
    <svg
      viewBox="0 0 320 380"
      className="portrait-ph"
      role="img"
      aria-label="Photo placeholder for the founder"
    >
      <rect
        x="2"
        y="2"
        width="316"
        height="376"
        rx="12"
        fill="var(--paper-deep)"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeDasharray="10 8"
      />
      <circle cx="160" cy="150" r="58" fill="none" stroke="var(--muted)" strokeWidth="3" />
      <path
        d="M70 300 C80 236 240 236 250 300"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text
        x="160"
        y="346"
        textAnchor="middle"
        fontFamily="var(--font-hand)"
        fontWeight="600"
        fontSize="28"
        fill="var(--muted)"
      >
        Your photo here
      </text>
    </svg>
  );
}
