import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/episodes";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Questions" },
  { to: "/about", label: "About" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
] as const;

export function Mark({ children }: { children: ReactNode }) {
  return <mark className="wc-mark">{children}</mark>;
}

export function Stamp({ t }: { t: string }) {
  return <span className="wc-stamp">{t}</span>;
}

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="wc">
      <a href="#main" className="wc-skip">
        Skip to content
      </a>
      <header className="wc-head">
        <div className="wc-wrap wc-head-in">
          <Link to="/" className="wc-logo" onClick={() => setOpen(false)}>
            Wildly <em>Curious</em>
          </Link>
          <button
            type="button"
            className="wc-burger"
            aria-expanded={open}
            aria-controls="wc-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="wc-nav" className={open ? "wc-nav is-open" : "wc-nav"} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "is-active", "aria-current": "page" }}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="wc-foot">
        <div className="wc-wrap wc-grid">
          <p className="wc-foot-big">
            Stay <Mark>curious</Mark>.
          </p>
          <div className="wc-foot-col">
            <h2>{LISTEN_LINKS.length > 0 ? "Listen" : "The show"}</h2>
            {LISTEN_LINKS.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            {LISTEN_LINKS.length === 0 && (
              <>
                <Link to="/about">About</Link>
                <Link to="/episodes">Questions we follow</Link>
              </>
            )}
          </div>
          <div className="wc-foot-col">
            <h2>Write in</h2>
            {BRAND.email && <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>}
            {BRAND.instagram && <span>{BRAND.instagram}</span>}
            <Link to="/contact">Pitch a guest</Link>
          </div>
          <p className="wc-foot-small">
            © {new Date().getFullYear()} {BRAND.name}.{BRAND.host && ` Hosted by ${BRAND.host}.`}
          </p>
        </div>
      </footer>
    </div>
  );
}
