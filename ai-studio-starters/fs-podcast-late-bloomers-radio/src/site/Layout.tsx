import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/episodes";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Topics" },
  { to: "/work-with-me", label: "Work with me" },
  { to: "/contact", label: "Contact" },
] as const;

/** Hand-drawn waveform used as a section rule. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`lb-wave ${className}`}
      viewBox="0 0 600 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 21 C 20 20, 30 18, 42 21 S 60 9, 70 20 S 84 33, 96 19 S 108 4, 120 20 S 136 36, 148 21 S 160 12, 174 20 S 190 28, 200 20 S 214 2, 228 19 S 244 38, 256 22 S 270 14, 282 20 S 296 25, 310 20 S 322 7, 334 21 S 350 34, 362 20 S 378 11, 392 21 S 404 30, 418 19 S 432 6, 446 20 S 460 31, 474 21 S 490 15, 504 20 S 520 24, 534 20 S 548 13, 562 21 S 584 20, 600 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lb">
      <a className="lb-skip" href="#main">
        Skip to content
      </a>
      <header className="lb-header">
        <Link to="/" className="lb-mark" onClick={() => setOpen(false)}>
          <span className="lb-mark-name">Late Bloomers</span>
          <span className="lb-mark-sub">Radio</span>
        </Link>
        <button
          className="lb-menu-btn"
          aria-expanded={open}
          aria-controls="lb-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="lb-nav" className={`lb-nav ${open ? "is-open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="lb-nav-link"
              activeProps={{ className: "is-active", "aria-current": "page" }}
              activeOptions={{ exact: n.to === "/" }}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="lb-footer">
        <Wave className="lb-footer-wave" />
        <div className="lb-footer-grid">
          <div>
            <p className="lb-footer-name">{BRAND.name}</p>
            <p className="lb-footer-tag">{BRAND.tagline}</p>
          </div>
          {LISTEN_LINKS.length > 0 ? (
            <div>
              <p className="lb-label">Listen</p>
              <ul className="lb-footer-list">
                {LISTEN_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div>
              <p className="lb-label">The show</p>
              <ul className="lb-footer-list">
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/episodes">What we talk about</Link>
                </li>
                <li>
                  <Link to="/work-with-me">Work with me</Link>
                </li>
              </ul>
            </div>
          )}
          <div>
            <p className="lb-label">Write to the show</p>
            <ul className="lb-footer-list">
              {BRAND.email && (
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
              )}
              {BRAND.instagram && BRAND.instagramUrl && (
                <li>
                  <a href={BRAND.instagramUrl}>{BRAND.instagram}</a>
                </li>
              )}
              <li>
                <Link to="/contact">Pitch a guest</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="lb-footer-fine">
          © {new Date().getFullYear()} {BRAND.name}.{BRAND.host && ` Hosted by ${BRAND.host}.`}
        </p>
      </footer>
    </div>
  );
}
