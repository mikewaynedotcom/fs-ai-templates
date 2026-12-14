import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/talks", label: "Talks" },
  { to: "/media", label: "Media kit" },
] as const;

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mx">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="hd">
        <div className="wrap">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <i aria-hidden="true" />
            {BRAND.name}
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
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
            <Link to="/book" className="cta" onClick={() => setOpen(false)}>
              Book Maya
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ft">
        <div className="wrap">
          <div className="ft-grid">
            <div>
              <p className="h-m" style={{ maxWidth: "18em" }}>
                Say the hard thing early, plainly, and with the door left open.
              </p>
              <p style={{ opacity: 0.7, marginTop: 16 }}>
                {BRAND.name} speaks on communication and hard conversations at work.
              </p>
            </div>
            <ul aria-label="Pages">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/book">Book Maya</Link>
              </li>
            </ul>
            <ul aria-label="Contact">
              <li>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li>
                <a href={`tel:${BRAND.phone.replace(/\D/g, "")}`}>{BRAND.phone}</a>
              </li>
              <li>{BRAND.city}</li>
            </ul>
          </div>
          <small>
            © {new Date().getFullYear()} {BRAND.name}. Contact details are placeholders.
          </small>
        </div>
      </footer>
    </div>
  );
}

/** One line of Maya's own words, set as a transcript row with a margin timestamp. */
export function Line({
  t,
  who = "Maya",
  children,
  q = false,
}: {
  t: string;
  who?: string;
  children: ReactNode;
  q?: boolean;
}) {
  return (
    <div className={`tx-row${q ? " tx-q" : ""}`}>
      <div className="tx-who">
        <b>{who}</b>
        <time>{t}</time>
      </div>
      <div className="tx-say">{children}</div>
    </div>
  );
}

export function Placeholder({
  title,
  children,
  className = "",
}: {
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`ph ${className}`}>
      <div>
        <strong>{title}</strong>
        {children}
      </div>
    </div>
  );
}
