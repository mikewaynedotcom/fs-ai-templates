import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BRAND } from "@/brand";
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
                {n.label}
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
              <h4>Listen</h4>
              <ul>
                <li>
                  <a href={BRAND.listen.apple}>Apple Podcasts</a>
                </li>
                <li>
                  <a href={BRAND.listen.spotify}>Spotify</a>
                </li>
                <li>
                  <a href={BRAND.listen.youtube}>YouTube</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Write in</h4>
              <ul>
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
                <li>{BRAND.phone}</li>
                <li>
                  <a href={BRAND.instagramUrl}>{BRAND.instagram}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="ftr-base">
            <span>
              © {new Date().getFullYear()} {BRAND.name}. Hosted by {BRAND.host}.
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
        <h3>
          {ep.title}
          <span className="placeholder-tag">Sample</span>
        </h3>
        <p>{ep.note}</p>
      </div>
      <div className="card-meta">{ep.length}</div>
      <span className="card-hole" aria-hidden="true" />
    </li>
  );
}

export type Episode = { no: number; shelf: string; title: string; note: string; length: string };

// PLACEHOLDER episodes. Replace with your real catalog.
export const EPISODES: Episode[] = [
  {
    no: 12,
    shelf: "Fiction",
    title: "Sample episode: the slow-burn family novel",
    note: "Your episode summary goes here. One or two plain sentences on the book and what the conversation covers.",
    length: "52 min",
  },
  {
    no: 11,
    shelf: "Memoir",
    title: "Sample episode: a memoir about starting over",
    note: "Your episode summary goes here. Who joined you and the question you kept coming back to.",
    length: "47 min",
  },
  {
    no: 10,
    shelf: "Classics",
    title: "Sample episode: rereading a classic at forty",
    note: "Your episode summary goes here. What changed on the second read.",
    length: "58 min",
  },
  {
    no: 9,
    shelf: "Mystery",
    title: "Sample episode: the twist we argued about",
    note: "Your episode summary goes here. Spoiler notes and timestamps can live here too.",
    length: "44 min",
  },
  {
    no: 8,
    shelf: "Fiction",
    title: "Sample episode: a debut that surprised us",
    note: "Your episode summary goes here. Keep it short and specific.",
    length: "49 min",
  },
  {
    no: 7,
    shelf: "Author chat",
    title: "Sample episode: a conversation with an author",
    note: "Your episode summary goes here. Name your guest and their book.",
    length: "61 min",
  },
  {
    no: 6,
    shelf: "Memoir",
    title: "Sample episode: letters, diaries and private lives",
    note: "Your episode summary goes here.",
    length: "45 min",
  },
  {
    no: 5,
    shelf: "Classics",
    title: "Sample episode: the book everyone pretends to have read",
    note: "Your episode summary goes here.",
    length: "55 min",
  },
];
