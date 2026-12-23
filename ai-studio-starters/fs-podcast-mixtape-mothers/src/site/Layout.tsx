import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/data";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Questions" },
  { to: "/sponsors", label: "Sponsors" },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mm">
      <a className="mm-skip" href="#main">
        Skip to content
      </a>
      <header className="mm-head">
        <div className="mm-wrap">
          <Link to="/" className="mm-logo" aria-label={`${BRAND.name} home`}>
            <span className="mm-reel" aria-hidden="true">
              <span />
              <span />
            </span>
            {BRAND.name}
          </Link>
          <button
            className="mm-burger"
            aria-expanded={open}
            aria-controls="mm-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="mm-nav" className={`mm-nav${open ? " is-open" : ""}`} aria-label="Main">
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
            <Link to="/contact" className="mm-nav-cta" onClick={() => setOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="mm-foot">
        <div className="mm-wrap">
          <div className="mm-foot-grid">
            <div>
              <h2 className="mm-d">Press play on your own story.</h2>
              <p style={{ maxWidth: "40ch", opacity: 0.85 }}>{BRAND.description}</p>
            </div>
            <div>
              <p className="mm-eyebrow">Pages</p>
              <ul>
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to}>{n.label}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mm-eyebrow">{LISTEN_LINKS.length > 0 ? "Listen" : "Take part"}</p>
              <ul>
                {LISTEN_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
                <li>
                  <Link to="/contact">Pitch your mixtape</Link>
                </li>
                {BRAND.email && (
                  <li>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>
          <small>
            © {new Date().getFullYear()} {BRAND.name}.{BRAND.host && ` Hosted by ${BRAND.host}.`}
          </small>
        </div>
      </footer>
    </div>
  );
}

export function ListenLinks() {
  if (LISTEN_LINKS.length === 0)
    return (
      <div className="mm-listen">
        <Link className="mm-link" to="/episodes">
          See what we ask
        </Link>
        <Link className="mm-link" to="/contact">
          Pitch your mixtape
        </Link>
      </div>
    );
  return (
    <div className="mm-listen">
      <span>Listen on</span>
      {LISTEN_LINKS.map((l) => (
        <a key={l.label} className="mm-link" href={l.href}>
          {l.label}
        </a>
      ))}
    </div>
  );
}
