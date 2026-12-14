import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/talks", label: "Talks" },
  { to: "/media", label: "Media kit" },
] as const;

export function Rope({ thin = false }: { thin?: boolean }) {
  return <div className={thin ? "rope thin" : "rope"} role="presentation" />;
}

export function Lane({
  no,
  tone = "",
  children,
  label,
}: {
  no: string;
  tone?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <section className={`lane ${tone}`} aria-label={label}>
      <div className="lane-no" aria-hidden="true">
        {no}
      </div>
      <div className="lane-body">{children}</div>
    </section>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="km">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="km-head">
        <div className="wrap">
          <Link to="/" className="km-logo">
            Keisha <span>Monroe</span>
          </Link>
          <button
            className="km-burger"
            aria-expanded={open}
            aria-controls="km-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="km-nav" className={open ? "km-nav open" : "km-nav"} aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="km-cta" onClick={() => setOpen(false)}>
              Book Keisha
            </Link>
          </nav>
        </div>
      </header>
      <Rope />
      <main id="main">{children}</main>
      <Rope />
      <footer className="km-foot">
        <div className="wrap">
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 30,
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              {BRAND.name}
            </p>
            <p>Speaker on performance and mindset under pressure. Based in {BRAND.city}.</p>
            <p>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> · {BRAND.phone}
            </p>
          </div>
          <nav aria-label="Footer">
            <Link to="/">Home</Link>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
            <Link to="/book">Book</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
