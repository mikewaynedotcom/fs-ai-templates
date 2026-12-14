import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/talks", label: "Talks" },
  { to: "/media", label: "Media kit" },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="af">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="hd">
        <div className="wrap">
          <Link to="/" className="mark">
            Amara Fields<small>Women's health at work</small>
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={`nav ${open ? "open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="cta" onClick={() => setOpen(false)}>
              Book Amara
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ft">
        <div className="wrap">
          <div>
            <h2>Amara Fields</h2>
            <p>Keynotes and workshops on women's health at work.</p>
            <p>{BRAND.city}</p>
          </div>
          <div>
            <p>
              <Link to="/talks">Talks</Link>
            </p>
            <p>
              <Link to="/media">Media kit</Link>
            </p>
            <p>
              <Link to="/book">Booking inquiry</Link>
            </p>
          </div>
          <div>
            <p>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
            <p>{BRAND.phone}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Numbered footnote marker that opens its note on hover or tap. */
export function Fn({ n, children }: { n: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <span className={`fn ${open ? "open" : ""}`} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className="fn-btn"
        aria-expanded={open}
        aria-label={`Note ${n}`}
        onClick={() => setOpen(!open)}
      >
        {n}
      </button>
      <span className="fn-pop" role="note">
        {children}
      </span>
    </span>
  );
}

export function Sn({ n, children }: { n: number; children: ReactNode }) {
  return (
    <p className="sn">
      <b>{n}</b>
      {children}
    </p>
  );
}

export function Ph({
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

export const TALKS = [
  {
    n: "I",
    title: "The Quiet Forty Percent",
    promise: "What changes when a workplace plans for menopause instead of around it.",
    who: "Senior leaders, HR and people teams, women's networks",
    formats: "Keynote (45 to 60 min), virtual keynote",
  },
  {
    n: "II",
    title: "Write the Policy Together",
    promise: "A working session where HR leaves with a draft health policy staff helped shape.",
    who: "HR directors, benefits leads, employee resource groups",
    formats: "Half-day workshop, two-part virtual workshop",
  },
  {
    n: "III",
    title: "The Manager's First Conversation",
    promise: "How a manager can respond well when someone says I'm not okay, and what to say next.",
    who: "People managers and team leads",
    formats: "Workshop (90 min), virtual session",
  },
  {
    n: "IV",
    title: "Fertility, Caregiving and the Calendar",
    promise: "Practical flexibility for the years when health and family pull at the same hours.",
    who: "Conference audiences, all-staff events, wellness weeks",
    formats: "Keynote, panel, virtual lunch and learn",
  },
];
