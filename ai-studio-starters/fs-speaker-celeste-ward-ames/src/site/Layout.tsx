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

export function Cue({ n, title, note }: { n: string; title: string; note?: string }) {
  return (
    <aside className="cue" aria-label={`Cue ${n}: ${title}`}>
      <b>Cue {n}</b>
      {title}
      {note ? <span>{note}</span> : null}
    </aside>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="cw">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="cw-head">
        <Link to="/" className="cw-mark">
          <b>{BRAND.name}</b>
          <small>Leadership and resilience speaker</small>
        </Link>
        <button
          className="cw-menu"
          aria-expanded={open}
          aria-controls="cw-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="cw-nav" className={`cw-nav${open ? " open" : ""}`} aria-label="Main">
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
          <Link to="/book" className="cw-cta" onClick={() => setOpen(false)}>
            Book Celeste
          </Link>
        </nav>
      </header>
      <main id="main" className="pg">
        {children}
      </main>
      <footer className="cw-foot">
        <div className="f1">
          <b>Steady people steady rooms.</b>
          {BRAND.city && <span>{BRAND.city}</span>}
        </div>
        <div className="f2">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
          <Link to="/book">Book Celeste</Link>
        </div>
        <div className="f3">
          {BRAND.email && <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>}
          {BRAND.phone && <a href={`tel:${BRAND.phone.replace(/[^0-9]/g, "")}`}>{BRAND.phone}</a>}
          {!BRAND.email && !BRAND.phone && <Link to="/book">Send a booking inquiry</Link>}
        </div>
        <small>
          © {new Date().getFullYear()} {BRAND.name}
        </small>
      </footer>
    </div>
  );
}
