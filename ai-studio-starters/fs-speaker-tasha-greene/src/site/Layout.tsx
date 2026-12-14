import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";

// EDIT: talk titles that run in the ticker under the header.
export const TALK_TITLES = [
  "Ask for the sale",
  "Price like you mean it",
  "The founder's first hundred customers",
  "Selling without the script",
];

const NAV = [
  { to: "/about", label: "About" },
  { to: "/talks", label: "Talks" },
  { to: "/media", label: "Media kit" },
] as const;

export function Ticker() {
  const items = [...TALK_TITLES, ...TALK_TITLES, ...TALK_TITLES, ...TALK_TITLES];
  return (
    <div className="ticker" aria-label="Talk titles">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={i} aria-hidden={i >= TALK_TITLES.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const first = BRAND.name.split(" ")[0];
  const rest = BRAND.name.split(" ").slice(1).join(" ");
  return (
    <div className="tg">
      <a href="#main" className="sr-only">
        Skip to content
      </a>
      <header className="hd">
        <div className="wrap">
          <Link to="/" className="logo">
            {first}&nbsp;<b>{rest}</b>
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
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="cta" onClick={() => setOpen(false)}>
              Book {first}
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ft">
        <div className="wrap">
          <span className="kicker" style={{ color: "var(--tomato)" }}>
            Planning an event for women who sell?
          </span>
          <Link to="/book" className="ft-big">
            Let's talk dates&nbsp;→
          </Link>
          <div className="ft-row">
            <span>
              {BRAND.name} · {BRAND.city} · <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> ·{" "}
              {BRAND.phone}
            </span>
            <nav aria-label="Footer">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/talks">Talks</Link>
              <Link to="/media">Media kit</Link>
              <Link to="/book">Book</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Placeholder({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="ph">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

export function TicketCTA({ bg = "var(--ink)" }: { bg?: string }) {
  return (
    <div className="ticket" style={{ ["--bandbg" as string]: bg }}>
      <div className="ticket-main">
        <span className="kicker">Bring her to your event</span>
        <p className="disp h3">
          Keynote, workshop or virtual. Tell us the date and we'll hold it while we talk.
        </p>
        <p style={{ margin: "18px 0 26px", maxWidth: "48ch" }}>
          One short form. You'll hear back within two business days with availability and a call
          time.
        </p>
        <Link to="/book" className="btn">
          Start a booking inquiry →
        </Link>
      </div>
      <div className="ticket-stub">
        <span className="admit">
          Admit
          <br />
          one
          <br />
          room
        </span>
        <span className="serial">No. 0001 · Booking</span>
      </div>
    </div>
  );
}
