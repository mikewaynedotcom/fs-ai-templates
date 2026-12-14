import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { BRAND } from "@/brand";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: "Episodes" },
  { to: "/members", label: "Members" },
  { to: "/contact", label: "Contact" },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sa">
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <header className="sa-header">
        <Link to="/" className="sa-wordmark" onClick={() => setOpen(false)}>
          <span className="sa-wordmark-ring" aria-hidden="true">
            2
          </span>
          <span>{BRAND.name}</span>
        </Link>
        <button
          type="button"
          className="sa-menu-btn"
          aria-expanded={open}
          aria-controls="sa-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="sa-nav" className={`sa-nav${open ? " is-open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="sa-nav-link"
              activeProps={{ className: "is-active", "aria-current": "page" }}
              activeOptions={{ exact: n.to === "/" }}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/members" className="sa-nav-cta" onClick={() => setOpen(false)}>
            Join the waitlist
          </Link>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="sa-footer">
        <div className="sa-footer-top">
          <p className="sa-footer-line">New episodes every week. The circle meets every month.</p>
          <div className="sa-footer-cols">
            <div>
              <h2 className="sa-footer-h">Listen</h2>
              <a href={BRAND.listen.apple}>Apple Podcasts</a>
              <a href={BRAND.listen.spotify}>Spotify</a>
              <a href={BRAND.listen.youtube}>YouTube</a>
            </div>
            <div>
              <h2 className="sa-footer-h">Pages</h2>
              {NAV.map((n) => (
                <Link key={n.to} to={n.to}>
                  {n.label}
                </Link>
              ))}
            </div>
            <div>
              <h2 className="sa-footer-h">Write in</h2>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={`tel:${BRAND.phone.replace(/[^0-9+]/g, "")}`}>{BRAND.phone}</a>
              <a href={BRAND.instagramUrl}>{BRAND.instagram}</a>
            </div>
          </div>
        </div>
        <p className="sa-footer-legal">
          © {new Date().getFullYear()} {BRAND.name} · Hosted by {BRAND.host}
        </p>
      </footer>
    </div>
  );
}

/** Split section: the heading sticks on the left while the right column scrolls. */
export function Split({
  kicker,
  title,
  children,
  tone = "bone",
  id,
}: {
  kicker: string;
  title: ReactNode;
  children: ReactNode;
  tone?: "bone" | "blush" | "plum";
  id?: string;
}) {
  return (
    <section className={`sa-split sa-tone-${tone}`} id={id}>
      <div className="sa-split-head">
        <div className="sa-split-sticky">
          <p className="sa-kicker">{kicker}</p>
          <h2 className="sa-split-title">{title}</h2>
        </div>
      </div>
      <div className="sa-split-body">{children}</div>
    </section>
  );
}

/** The signature membership card. */
export function MemberCard({ number = "No. 000" }: { number?: string }) {
  return (
    <figure className="sa-card" aria-label="Sample membership card">
      <div className="sa-card-top">
        <span className="sa-card-ring" aria-hidden="true">
          2
        </span>
        <span className="sa-card-label">Member</span>
      </div>
      <p className="sa-card-name">Member name here</p>
      <div className="sa-card-meta">
        <div>
          <span>Circle</span>
          <strong>{BRAND.name.replace("The ", "")}</strong>
        </div>
        <div>
          <span>Since</span>
          <strong>Month 20XX</strong>
        </div>
        <div>
          <span>Card</span>
          <strong>{number}</strong>
        </div>
      </div>
      <figcaption className="sa-card-foot">Starting something new, on purpose.</figcaption>
    </figure>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <div className="sa-ph">{children}</div>;
}
