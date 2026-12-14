import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home", n: "I" },
  { to: "/about", label: "About", n: "II" },
  { to: "/talks", label: "Talks", n: "III" },
  { to: "/media", label: "Media kit", n: "IV" },
  { to: "/book", label: "Book Lena", n: "V" },
] as const;

/** Each page is a chapter: running head on top, folio at the foot. */
export function Layout({
  chapter,
  runningHead,
  folio,
  children,
}: {
  chapter: string;
  runningHead: string;
  folio: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lm">
      <a className="lm-skip" href="#main">
        Skip to content
      </a>
      <header className="lm-head">
        <Link to="/" className="lm-mark">
          {BRAND.name}
        </Link>
        <p className="lm-running" aria-hidden="true">
          <span>{chapter}</span>
          <span className="lm-running-dot">·</span>
          <em>{runningHead}</em>
        </p>
        <button
          type="button"
          className="lm-menu"
          aria-expanded={open}
          aria-controls="lm-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Contents"}
        </button>
        <nav id="lm-nav" className={`lm-nav ${open ? "is-open" : ""}`} aria-label="Main">
          <ol>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "is-here", "aria-current": "page" }}
                  onClick={() => setOpen(false)}
                >
                  <span className="lm-nav-n">{n.n}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="lm-foot">
        <div className="lm-foot-folio" aria-label={`Page ${folio}`}>
          <span className="lm-rule" />
          <span className="lm-folio-n">{folio}</span>
          <span className="lm-rule" />
        </div>
        <div className="lm-foot-cols">
          <p className="lm-foot-name">
            {BRAND.name}
            <em> storyteller, author, speaker</em>
          </p>
          <p>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <br />
            {BRAND.phone}
            <br />
            {BRAND.city}
          </p>
          <p>
            <Link to="/book">Send a booking inquiry</Link>
            <br />
            <Link to="/media">Media kit</Link>
          </p>
        </div>
        <p className="lm-colophon">
          Set in Bodoni Moda and Hanken Grotesk. © {new Date().getFullYear()} {BRAND.name}.
        </p>
      </footer>
    </div>
  );
}

export function ChapterOpen({
  num,
  title,
  kicker,
}: {
  num: string;
  title: ReactNode;
  kicker?: string;
}) {
  return (
    <section className="lm-chapter">
      <p className="lm-chapter-num">Chapter {num}</p>
      <h1 className="lm-chapter-title">{title}</h1>
      {kicker && <p className="lm-chapter-kicker">{kicker}</p>}
      <span className="lm-chapter-orn" aria-hidden="true">
        ❦
      </span>
    </section>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <div className="lm-ph">{children}</div>;
}
