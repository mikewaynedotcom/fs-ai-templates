import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/episodes";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Topics" },
  { to: "/community", label: "Community" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="sw">
      <a href="#main" className="sw-skip">
        Skip to content
      </a>
      <header className="sw-head">
        <Link to="/" className="sw-mark">
          Still <em>Water</em>
        </Link>
        <button
          type="button"
          className="sw-menu-btn"
          aria-expanded={open}
          aria-controls="sw-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="sw-nav" className="sw-nav" data-open={open} aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main" className="sw-page">
        {children}
      </main>
      <footer className="sw-foot">
        <div>
          <Link to="/" className="sw-mark">
            Still Water
          </Link>
          <p className="sw-small" style={{ color: "inherit", opacity: 0.75, marginTop: ".5rem" }}>
            {BRAND.host ? `Hosted by ${BRAND.host}` : "A podcast on faith and rest"}
          </p>
        </div>
        <p
          style={{
            fontFamily: "var(--sw-display)",
            fontSize: "1.5rem",
            fontStyle: "italic",
            maxWidth: "28rem",
          }}
        >
          He leads me beside still waters. He restores my soul.
          <span
            className="sw-small"
            style={{
              display: "block",
              color: "inherit",
              opacity: 0.7,
              fontStyle: "normal",
              fontFamily: "var(--sw-text)",
              marginTop: ".5rem",
            }}
          >
            Psalm 23:2–3
          </span>
        </p>
        <ul>
          {LISTEN_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <Link to="/community">Join the circle</Link>
          </li>
          <li>
            {BRAND.email ? (
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            ) : (
              <Link to="/contact">Write to the show</Link>
            )}
          </li>
        </ul>
        <small>
          © {new Date().getFullYear()} {BRAND.name}
        </small>
      </footer>
    </div>
  );
}

export function Arch({
  children,
  caption,
  narrow,
}: {
  children: ReactNode;
  caption?: string;
  narrow?: boolean;
}) {
  return (
    <figure style={{ margin: 0 }}>
      <div className={`sw-arch${narrow ? " sw-arch--narrow" : ""}`}>{children}</div>
      {caption ? <figcaption className="sw-arch-cap">{caption}</figcaption> : null}
    </figure>
  );
}
