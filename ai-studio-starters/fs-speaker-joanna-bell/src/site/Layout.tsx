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

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="jb">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="jb-head">
        <div className="jb-head-in">
          <Link to="/" className="jb-mark">
            Joanna <em>Bell</em>
          </Link>
          <button
            className="jb-menu"
            aria-expanded={open}
            aria-controls="jb-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="jb-nav" className={`jb-nav ${open ? "open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/book" className="jb-nav-cta" onClick={() => setOpen(false)}>
              Book Joanna
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="jb-foot">
        <div className="jb-foot-in">
          <div>
            <p style={{ fontSize: "1.6rem", lineHeight: 1.25, margin: 0, maxWidth: "22rem" }}>
              Words for women who are tired of hurrying past their own calling.
            </p>
          </div>
          <div>
            <span className="jb-label">Pages</span>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
            <Link to="/book">Book Joanna</Link>
          </div>
          <div>
            <span className="jb-label">Contact</span>
            <Link to="/book">Send a booking inquiry</Link>
            {BRAND.email && <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>}
            {BRAND.phone && <a href={`tel:${BRAND.phone.replace(/\D/g, "")}`}>{BRAND.phone}</a>}
            {BRAND.city && (
              <span style={{ display: "block", padding: ".2rem 0" }}>{BRAND.city}</span>
            )}
          </div>
        </div>
        <div className="jb-foot-base">
          © {new Date().getFullYear()} {BRAND.name}
        </div>
      </footer>
    </div>
  );
}
