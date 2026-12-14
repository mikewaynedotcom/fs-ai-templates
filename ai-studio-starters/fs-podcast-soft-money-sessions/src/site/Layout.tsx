import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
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
                Calm money conversations for women. A new episode most weeks, hosted by {BRAND.host}
                .
              </p>
            </div>
            <div>
              <h4>Listen</h4>
              <a href={BRAND.listen.apple}>Apple Podcasts</a>
              <a href={BRAND.listen.spotify}>Spotify</a>
              <a href={BRAND.listen.youtube}>YouTube</a>
            </div>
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
            <span>
              {BRAND.email} · {BRAND.instagram}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Rule() {
  return <hr className="sm-dbl" />;
}
