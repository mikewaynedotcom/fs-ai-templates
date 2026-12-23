import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/episodes";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Questions" },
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
                Interviews with women who build companies.
                {BRAND.host && ` Hosted by ${BRAND.host}.`}
              </p>
            </div>
            <div>
              <h4>{LISTEN_LINKS.length > 0 ? "Listen" : "Pages"}</h4>
              <ul>
                {LISTEN_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
                {LISTEN_LINKS.length === 0 &&
                  NAV.slice(1, 4).map((n) => (
                    <li key={n.to}>
                      <Link to={n.to}>{n.label}</Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div>
              <h4>Reach us</h4>
              <ul>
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
          <p style={{ fontSize: 14, color: "var(--fd-mute)", marginTop: 40 }}>
            &copy; {new Date().getFullYear()} {BRAND.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
