import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import "./theme.css";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/talks", label: "Talks" },
  { to: "/media", label: "Media kit" },
] as const;

/** The signature "breath line": a slow sine wave that draws across each section break. */
export function BreathLine() {
  const pts: string[] = [];
  for (let x = 0; x <= 1200; x += 10) {
    const y = 20 + Math.sin((x / 1200) * Math.PI * 4) * 12;
    pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
  }
  return (
    <svg className="nh-breath" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={pts.join(" ")} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Placeholder({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="nh-ph">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="nh">
      <header className="nh-head">
        <div className="nh-wrap">
          <Link to="/" className="nh-logo">
            Noor Halvorsen<span>.</span>
          </Link>
          <button
            className="nh-menu"
            aria-expanded={open}
            aria-controls="nh-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="nh-nav" className={`nh-nav${open ? " open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "active" }}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="nh-btn" onClick={() => setOpen(false)}>
              Book Noor
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <BreathLine />
      <footer className="nh-foot">
        <div className="nh-wrap">
          <div>
            <big>Noor Halvorsen</big>
            <p>Speaker on women's wellbeing and burnout recovery at work.</p>
          </div>
          <nav aria-label="Footer">
            <Link to="/about">About</Link>
            <Link to="/talks">Talks</Link>
            <Link to="/media">Media kit</Link>
            <Link to="/book">Book Noor</Link>
          </nav>
          <div>
            <p>{BRAND.email}</p>
            <p>{BRAND.phone}</p>
            <p>Based in {BRAND.city}, speaking anywhere</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
