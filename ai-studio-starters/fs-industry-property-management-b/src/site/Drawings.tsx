// Hand-built line drawings for the Keystone Lane site. No images, no fonts inside the SVGs
// except the small room labels, which inherit the page's text font.

/** The quiet blueprint-style floor plan in the hero: a typical Brooklyn floor-through. */
export function FloorPlan() {
  return (
    <svg className="kl-plan" viewBox="0 0 520 340" role="img" aria-labelledby="kl-plan-title">
      <title id="kl-plan-title">
        Line drawing of a floor plan for a Brooklyn floor-through apartment
      </title>

      {/* faint drafting grid */}
      <g className="kl-plan__grid" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 40} y1="10" x2={20 + i * 40} y2="330" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="10" y1={10 + i * 40} x2="510" y2={10 + i * 40} />
        ))}
      </g>

      {/* dimension lines */}
      <g className="kl-plan__dim" aria-hidden="true">
        <path d="M50 30H470M50 24v12M470 24v12" />
        <path d="M24 60V290M18 60h12M18 290h12" />
        <text x="260" y="22" textAnchor="middle">
          about 50 ft, front to back
        </text>
        <text x="14" y="175" textAnchor="middle" transform="rotate(-90 14 175)">
          20 ft
        </text>
      </g>

      {/* walls */}
      <g className="kl-plan__walls">
        {/* outer walls with window openings left in the front and back walls */}
        <path
          className="kl-plan__outer"
          d="M50 90V60H470V96M470 152V290H372M332 290H50V242M50 198V132"
        />
        {/* interior walls with door openings */}
        <path d="M180 60V150M180 195V290" />
        <path d="M180 220H230M270 220H320M355 220H400M440 220H470" />
        <path d="M310 60V220M370 60V220" />
      </g>

      {/* windows: three thin lines in each opening */}
      <g className="kl-plan__win" aria-hidden="true">
        <path d="M47 90V132M50 90V132M53 90V132" />
        <path d="M47 198V242M50 198V242M53 198V242" />
        <path d="M467 96V152M470 96V152M473 96V152" />
      </g>

      {/* door swings */}
      <g className="kl-plan__door" aria-hidden="true">
        <path d="M180 150H222" />
        <path d="M222 150A42 42 0 0 1 180 192" />
        <path d="M230 220V180" />
        <path d="M230 180A40 40 0 0 1 270 220" />
        <path d="M400 220V182" />
        <path d="M400 182A38 38 0 0 1 438 220" />
        <path d="M355 220V188" />
        <path d="M355 188A33 33 0 0 0 322 220" />
        <path d="M332 290V250" />
        <path d="M332 250A40 40 0 0 1 372 290" />
      </g>

      {/* stair */}
      <g className="kl-plan__stair" aria-hidden="true">
        <rect x="196" y="238" width="112" height="40" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={208 + i * 11} y1="238" x2={208 + i * 11} y2="278" />
        ))}
        <path d="M204 258H300M292 252l8 6-8 6" />
      </g>

      {/* fixtures, drawn lightly */}
      <g className="kl-plan__fix" aria-hidden="true">
        <rect x="318" y="68" width="44" height="22" rx="10" />
        <circle cx="352" cy="190" r="9" />
        <rect x="376" y="66" width="88" height="18" />
        <circle cx="398" cy="75" r="5" />
        <circle cx="416" cy="75" r="5" />
        <rect x="70" y="72" width="30" height="40" />
      </g>

      {/* room labels */}
      <g className="kl-plan__label">
        <text x="115" y="176" textAnchor="middle">
          Front room
        </text>
        <text x="245" y="138" textAnchor="middle">
          Bedroom
        </text>
        <text x="340" y="132" textAnchor="middle">
          Bath
        </text>
        <text x="420" y="160" textAnchor="middle">
          Kitchen
        </text>
        <text x="252" y="300" textAnchor="middle">
          Stair to cellar
        </text>
      </g>

      {/* a brass key tag hanging at the front door */}
      <g className="kl-plan__tag" aria-hidden="true">
        <path className="kl-plan__string" d="M352 290C352 304 348 312 344 318" />
        <g transform="translate(330 312) rotate(-8)">
          <path d="M6 0H22L28 6V30H0V6Z" />
          <circle cx="14" cy="7" r="2.6" />
        </g>
      </g>
    </svg>
  );
}

/** Small key-tag mark used in the wordmark and footer. */
export function TagMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`kl-tagmark ${className}`}
      viewBox="0 0 24 32"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 2H17L22 7V30H2V7Z" />
      <circle cx="12" cy="8" r="2.4" />
      <path d="M12 14V24M9 21H12" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="kl-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
