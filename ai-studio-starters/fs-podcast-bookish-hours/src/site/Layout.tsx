import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND, LISTEN_LINKS } from "@/brand";
import "./site.css";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/episodes", label: "Episodes" },
  { to: "/members", label: "Reading Club" },
] as const;

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bh">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="hdr">
        <div className="wrap hdr-in">
          <Link to="/" className="logo" onClick={() => setOpen(false)}>
            <span className="logo-mark" aria-hidden="true">
              BH
            </span>
            {BRAND.name}
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "active" }}
                activeOptions={{ exact: true }}
                onClick={() => setOpen(false)}
              >
                {n.to === "/episodes" && EPISODES.length === 0 ? "What We Read" : n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="nav-cta"
              activeProps={{ className: "nav-cta active" }}
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ftr">
        <div className="wrap">
          <div className="ftr-grid">
            <div>
              <p className="display" style={{ fontSize: 30, margin: 0 }}>
                {BRAND.name}
              </p>
              <p style={{ opacity: 0.8, maxWidth: "34ch" }}>{BRAND.tagline}</p>
            </div>
            <div>
              <h4>{LISTEN_LINKS.length > 0 ? "Listen" : "Browse"}</h4>
              <ul>
                {LISTEN_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
                {LISTEN_LINKS.length === 0 && (
                  <>
                    <li>
                      <Link to="/episodes">What we read</Link>
                    </li>
                    <li>
                      <Link to="/members">Reading club</Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
            <div>
              <h4>Write in</h4>
              <ul>
                <li>
                  <Link to="/contact">Suggest a book</Link>
                </li>
                {BRAND.email && (
                  <li>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </li>
                )}
                {BRAND.phone && <li>{BRAND.phone}</li>}
                {BRAND.instagram && BRAND.instagramUrl && (
                  <li>
                    <a href={BRAND.instagramUrl}>{BRAND.instagram}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>
          <div className="ftr-base">
            <span>
              © {new Date().getFullYear()} {BRAND.name}.{BRAND.host && ` Hosted by ${BRAND.host}.`}
            </span>
            <Link to="/dashboard">Staff inbox</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function EpisodeCard({ ep }: { ep: Episode }) {
  return (
    <li className="card">
      <div className="card-call">
        Episode {ep.no} · {ep.shelf}
      </div>
      <div className="card-body">
        <h3>{ep.title}</h3>
        <p>{ep.note}</p>
      </div>
      <div className="card-meta">{ep.length}</div>
      <span className="card-hole" aria-hidden="true" />
    </li>
  );
}

export type Episode = { no: number; shelf: string; title: string; note: string; length: string };

// Published episodes, newest first. While this list is empty, Home and /episodes show the
// shelves the show reads from (SHELVES below). Add an episode and the episode layouts take over.
export const EPISODES: Episode[] = [];

/** What the show reads. True with or without published episodes. */
export const SHELVES = [
  {
    shelf: "Fiction",
    title: "The slow-burn family novel",
    note: "Sisters, secrets and the dinner where it all comes out. We read these for the people.",
  },
  {
    shelf: "Memoir",
    title: "A life started over",
    note: "True stories about the year somebody changed her mind, or had it changed for her.",
  },
  {
    shelf: "Classics",
    title: "The one you read at sixteen",
    note: "Second reads of old favorites, with a few more years to bring to the page.",
  },
  {
    shelf: "Mystery",
    title: "The twist worth arguing about",
    note: "Clues, red herrings and a fair warning before anyone gives the ending away.",
  },
  {
    shelf: "Author chat",
    title: "Tea with the person who wrote it",
    note: "Conversations about first drafts and the scene that nearly got cut.",
  },
];

/** A shelf the show reads from, drawn as a library card. */
export function ShelfCard({ item }: { item: (typeof SHELVES)[number] }) {
  return (
    <li className="card">
      <div className="card-call">{item.shelf}</div>
      <div className="card-body">
        <h3>{item.title}</h3>
        <p>{item.note}</p>
      </div>
      <div className="card-meta" />
      <span className="card-hole" aria-hidden="true" />
    </li>
  );
}
