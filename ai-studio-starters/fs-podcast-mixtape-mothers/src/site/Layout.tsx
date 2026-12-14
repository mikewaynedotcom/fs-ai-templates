import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: "Episodes" },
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
              <p className="mm-eyebrow">Listen</p>
              <ul>
                <li>
                  <a href={BRAND.listen.apple}>Apple Podcasts</a>
                </li>
                <li>
                  <a href={BRAND.listen.spotify}>Spotify</a>
                </li>
                <li>
                  <a href={BRAND.listen.youtube}>YouTube</a>
                </li>
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
              </ul>
            </div>
          </div>
          <small>
            © {new Date().getFullYear()} {BRAND.name}. Hosted by {BRAND.host}.
          </small>
        </div>
      </footer>
    </div>
  );
}

export function ListenLinks() {
  return (
    <div className="mm-listen">
      <span>Listen on</span>
      <a className="mm-link" href={BRAND.listen.apple}>
        Apple Podcasts
      </a>
      <a className="mm-link" href={BRAND.listen.spotify}>
        Spotify
      </a>
      <a className="mm-link" href={BRAND.listen.youtube}>
        YouTube
      </a>
    </div>
  );
}
