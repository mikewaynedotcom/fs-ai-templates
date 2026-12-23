import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND } from "@/brand";
import { EPISODES } from "@/site/episodes";
import "./theme.css";
import "./site.css";

const NAV = [
  { to: "/", label: "Front Page" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: EPISODES.length > 0 ? "Episodes" : "Topics" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
] as const;

function today() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fs">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="dateline">
          <div className="wrap">
            <span suppressHydrationWarning>{today()}</span>
            <span>A podcast from the stoop</span>
            <span>{BRAND.borough}</span>
          </div>
        </div>
        <div className="wrap mast">
          <div className="mast-row">
            <Link to="/" className="mast-name" aria-label={`${BRAND.name}, home`}>
              <em>The</em> Front Stoop
            </Link>
            <p className="mast-tag">
              Neighborhood stories, told by the women who live them.
              {BRAND.host && ` Hosted by ${BRAND.host}.`}
            </p>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          <div className="wrap">
            <ul>
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "active" }}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
            </button>
            <Link to="/contact" className="nav-cta">
              Pitch a story
            </Link>
          </div>
        </nav>
        {open && (
          <div className="mobile-nav" id="mobile-nav">
            <div className="wrap">
              <ul>
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link
                      to={n.to}
                      activeOptions={{ exact: true }}
                      activeProps={{ className: "active" }}
                      onClick={() => setOpen(false)}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap foot-grid">
          <div>
            <p className="foot-name">{BRAND.name}</p>
            <p>
              A podcast about Brooklyn, block by block.
              {BRAND.host && ` Hosted by ${BRAND.host}.`}
            </p>
          </div>
          <div>
            <h3>{BRAND.listen.length > 0 ? "Listen" : "The show"}</h3>
            <ul>
              {BRAND.listen.map((l) => (
                <li key={l.label}>
                  <a href={l.href} rel="noopener" target="_blank">
                    {l.label}
                  </a>
                </li>
              ))}
              {BRAND.listen.length === 0 && (
                <>
                  <li>
                    <Link to="/about">About</Link>
                  </li>
                  <li>
                    <Link to="/episodes">What we talk about</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h3>Write in</h3>
            <ul>
              {BRAND.email && (
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
              )}
              {BRAND.phone && <li>{BRAND.phone}</li>}
              <li>
                <Link to="/contact">Suggest a guest</Link>
              </li>
              <li>
                <Link to="/sponsors">Sponsor the show</Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
