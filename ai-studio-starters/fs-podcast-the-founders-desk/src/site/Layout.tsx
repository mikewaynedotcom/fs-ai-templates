import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: "Episodes" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fd">
      <a className="fd-skip" href="#main">
        Skip to content
      </a>
      <header className="fd-head">
        <div className="fd-wrap">
          <Link to="/" className="fd-logo" onClick={() => setOpen(false)}>
            The Founders&rsquo; Desk <span>Podcast</span>
          </Link>
          <button
            type="button"
            className="fd-burger"
            aria-expanded={open}
            aria-controls="fd-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="fd-nav" className={`fd-nav${open ? " is-open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "is-active", "aria-current": "page" }}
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
      <footer className="fd-foot">
        <div className="fd-wrap">
          <p className="fd-foot-big" aria-hidden="true">
            The Founders&rsquo; Desk
          </p>
          <div className="fd-foot-grid">
            <div>
              <h4>The show</h4>
              <p style={{ margin: 0, maxWidth: "30em" }}>
                Interviews with women who build companies, hosted by {BRAND.host}. New conversations
                most weeks.
              </p>
            </div>
            <div>
              <h4>Listen</h4>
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
              </ul>
            </div>
            <div>
              <h4>Reach us</h4>
              <ul>
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
                <li>
                  <a href={BRAND.instagramUrl}>{BRAND.instagram}</a>
                </li>
                <li>
                  <Link to="/contact">Pitch a guest</Link>
                </li>
              </ul>
            </div>
          </div>
          <p style={{ fontSize: 14, color: "var(--fd-mute)", marginTop: 40 }}>
            &copy; {new Date().getFullYear()} {BRAND.name}. Contact details shown are placeholders.
          </p>
        </div>
      </footer>
    </div>
  );
}
