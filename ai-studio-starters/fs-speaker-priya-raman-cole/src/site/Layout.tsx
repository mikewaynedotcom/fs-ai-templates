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
    <div className="s">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="hd">
        <div className="wrap hd-in">
          <Link to="/" className="hd-name">
            {BRAND.name}
            <small>AI and the future of work</small>
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
            {NAV.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                onClick={() => setOpen(false)}
              >
                <span className="nav-num">0{i + 1}</span>
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="nav-book" onClick={() => setOpen(false)}>
              <span className="nav-num">05</span>Book Priya
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ft">
        <div className="wrap ft-in">
          <div className="ft-name">{BRAND.name}</div>
          <div className="ft-col">
            <span className="label">Pages</span>
            <Link to="/about">About</Link>
            <Link to="/talks">Talks</Link>
            <Link to="/media">Media kit</Link>
            <Link to="/book">Book</Link>
          </div>
          <div className="ft-col">
            <span className="label">Contact</span>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <span>{BRAND.phone}</span>
            <span>{BRAND.city}</span>
          </div>
          <div className="ft-col">
            <span className="label">Planners</span>
            <Link to="/media">AV and tech needs</Link>
            <Link to="/book">Check a date</Link>
          </div>
          <div className="ft-base">
            <span>
              © {new Date().getFullYear()} {BRAND.name}
            </span>
            <span>Contact details are placeholders</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function SecHead({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="sec-head">
      <b>{n}</b>
      <span>{children}</span>
    </div>
  );
}
