import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { BRAND, LISTEN_LINKS } from "@/brand";
import { EPISODES } from "@/site/episodes-data";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Topics" },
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
          <p className="sa-footer-line">Good company for a new beginning.</p>
          <div className="sa-footer-cols">
            {LISTEN_LINKS.length > 0 && (
              <div>
                <h2 className="sa-footer-h">Listen</h2>
                {LISTEN_LINKS.map((l) => (
                  <a key={l.label} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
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
              <Link to="/contact">Send a note</Link>
              {BRAND.email && <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>}
              {BRAND.phone && (
                <a href={`tel:${BRAND.phone.replace(/[^0-9+]/g, "")}`}>{BRAND.phone}</a>
              )}
              {BRAND.instagram && BRAND.instagramUrl && (
                <a href={BRAND.instagramUrl}>{BRAND.instagram}</a>
              )}
            </div>
          </div>
        </div>
        <p className="sa-footer-legal">
          © {new Date().getFullYear()} {BRAND.name}
          {BRAND.host && ` · Hosted by ${BRAND.host}`}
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
export function MemberCard() {
  return (
    <figure className="sa-card" aria-label="Members circle invitation">
      <div className="sa-card-top">
        <span className="sa-card-ring" aria-hidden="true">
          2
        </span>
        <span className="sa-card-label">Invitation</span>
      </div>
      <p className="sa-card-name">A seat with your name on it</p>
      <div className="sa-card-meta">
        <div>
          <span>Circle</span>
          <strong>{BRAND.name.replace("The ", "")}</strong>
        </div>
        <div>
          <span>Meets</span>
          <strong>Monthly</strong>
        </div>
        <div>
          <span>Where</span>
          <strong>Online</strong>
        </div>
      </div>
      <figcaption className="sa-card-foot">Starting something new, on purpose.</figcaption>
    </figure>
  );
}
