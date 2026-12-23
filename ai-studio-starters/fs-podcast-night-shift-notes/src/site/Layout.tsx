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
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
] as const;

// One horizontal band of the "shift schedule". The time sits on the left edge.
export function Band({
  time,
  label,
  alt,
  children,
}: {
  time: string;
  label: string;
  alt?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={alt ? "ns-band alt" : "ns-band"}>
      <div className="ns-band-in">
        <div className="ns-time" aria-hidden="true">
          <strong>{time}</strong>
          {label}
        </div>
        <div className="ns-body">{children}</div>
      </div>
    </section>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="ns">
      <a className="ns-skip" href="#main">
        Skip to content
      </a>
      <header className="ns-header">
        <div className="ns-header-in">
          <Link to="/" className="ns-logo" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 64 64" width={28} height={28} aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#0B0F1A" />
              <circle cx="32" cy="32" r="11" fill="#FF7A66" />
              <path d="M38 20a14 14 0 1 0 6 18 11 11 0 1 1-6-18z" fill="#EDEAE3" />
            </svg>
            {BRAND.name}
          </Link>
          <span className="ns-onair">
            <span className="ns-lamp" aria-hidden="true" />
            On air
          </span>
          <button
            type="button"
            className="ns-menu-btn"
            aria-expanded={open}
            aria-controls="ns-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="ns-nav" className={open ? "ns-nav open" : "ns-nav"} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ns-footer">
        <div className="ns-footer-in">
          <div>
            <p className="ns-display" style={{ fontSize: "1.6rem", margin: 0 }}>
              {BRAND.name}
            </p>
            <p className="ns-muted" style={{ maxWidth: "26rem" }}>
              A podcast for nurses and night workers. Made for the drive home.
            </p>
          </div>
          <div>
            <p className="ns-eyebrow">Pages</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ns-eyebrow">{LISTEN_LINKS.length > 0 ? "Listen" : "Take part"}</p>
            <ul>
              {LISTEN_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>
                <Link to="/contact">Pitch a story</Link>
              </li>
              {BRAND.email && (
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <p className="ns-fine">
          © {new Date().getFullYear()} {BRAND.name}.{BRAND.host && ` Hosted by ${BRAND.host}.`}
        </p>
      </footer>
    </div>
  );
}
