import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/talks", label: "Talks" },
  { to: "/media", label: "Media kit" },
] as const;

export function Layout({ children, folio }: { children: ReactNode; folio: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="lg-head">
        <div className="wrap">
          <Link to="/" className="lg-mark">
            <b>{BRAND.name}</b>
            <small>Financial confidence for women</small>
          </Link>
          <button
            className="lg-burger"
            aria-expanded={open}
            aria-controls="lg-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="lg-nav" className={`lg-nav ${open ? "open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "active" }}
                activeOptions={{ exact: true }}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="cta" onClick={() => setOpen(false)}>
              Book Danielle
            </Link>
          </nav>
        </div>
      </header>
      <div className="wrap">
        <div className="folio">
          <span>{folio}</span>
          <span>Ledger of {BRAND.name}</span>
        </div>
      </div>
      <main id="main">{children}</main>
      <footer className="lg-foot">
        <div className="wrap">
          <div>
            <b>{BRAND.name}</b>
            <p>
              Speaker on financial confidence for women. Based in {BRAND.city}, speaking everywhere.
            </p>
          </div>
          <ul>
            <li>
              <Link to="/talks">Talks</Link>
            </li>
            <li>
              <Link to="/media">Media kit</Link>
            </li>
            <li>
              <Link to="/book">Booking inquiry</Link>
            </li>
          </ul>
          <ul>
            <li>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </li>
            <li>{BRAND.phone}</li>
            <li>
              © {new Date().getFullYear()} {BRAND.name}
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export function Ph({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ph">
      <b>{label}</b>
      {children}
    </div>
  );
}
