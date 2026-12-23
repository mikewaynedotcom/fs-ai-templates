import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/episodes";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Topics" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="sm">
      <header className="sm-top">
        <div className="sm-wrap">
          <Link to="/" className="sm-mark" onClick={() => setOpen(false)}>
            {BRAND.name}
            <small>A podcast with {BRAND.host}</small>
          </Link>
          <button
            className="sm-menu"
            aria-expanded={open}
            aria-controls="sm-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="sm-nav" className={`sm-nav${open ? " open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "active", "aria-current": "page" }}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <hr className="sm-dbl sm-top-rule" />
      </header>
      <main>{children}</main>
      <footer className="sm-foot">
        <div className="sm-wrap">
          <p className="sm-display">{BRAND.name}</p>
          <hr className="sm-dbl" style={{ color: "var(--sm-brass)", marginTop: 28 }} />
          <div className="sm-foot-grid">
            <div>
              <h4>The show</h4>
              <p style={{ margin: 0, maxWidth: 380 }}>
                Calm money conversations for women, one topic at a time.
                {BRAND.host && ` Hosted by ${BRAND.host}.`}
              </p>
            </div>
            {LISTEN_LINKS.length > 0 && (
              <div>
                <h4>Listen</h4>
                {LISTEN_LINKS.map((l) => (
                  <a key={l.label} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
            <div>
              <h4>Pages</h4>
              {NAV.map((n) => (
                <Link key={n.to} to={n.to}>
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="sm-fine">
            <span>
              © {new Date().getFullYear()} {BRAND.name}
            </span>
            {(BRAND.email || BRAND.instagram) && (
              <span>{[BRAND.email, BRAND.instagram].filter(Boolean).join(" · ")}</span>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Rule() {
  return <hr className="sm-dbl" />;
}
