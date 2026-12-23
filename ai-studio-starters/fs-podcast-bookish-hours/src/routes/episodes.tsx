import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import Layout, { EPISODES, EpisodeCard, SHELVES, ShelfCard } from "@/site/Layout";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/episodes")({
  head: () => ({
    meta: [{ title: `${EPISODES.length > 0 ? "Episodes" : "What we read"} · ${BRAND.name}` }],
  }),
  component: EPISODES.length > 0 ? Episodes : Shelves,
});

const FILTERS = ["All shelves", ...Array.from(new Set(EPISODES.map((e) => e.shelf)))];

/** Shown until the first episode is added to src/site/Layout.tsx. */
function Shelves() {
  return (
    <Layout>
      <div className="wrap" style={{ padding: "72px 0 88px" }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">The catalog</div>
            <h1 className="display h-xl" style={{ marginTop: 10 }}>
              What we read
            </h1>
          </div>
          <p className="lede" style={{ margin: 0 }}>
            Our picks come from five shelves. Have a book in mind for one of them? We take
            suggestions.
          </p>
        </div>
        <ul className="catalog">
          {SHELVES.map((s) => (
            <ShelfCard key={s.shelf} item={s} />
          ))}
        </ul>
        <p style={{ marginTop: 28 }}>
          <Link to="/contact" className="link-arrow">
            Suggest a book
          </Link>
        </p>
      </div>
    </Layout>
  );
}

function Episodes() {
  const [shelf, setShelf] = useState("All shelves");
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      EPISODES.filter(
        (e) =>
          (shelf === "All shelves" || e.shelf === shelf) &&
          (q === "" || `${e.title} ${e.note}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [shelf, q],
  );
  return (
    <Layout>
      <div className="wrap" style={{ padding: "72px 0 88px" }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">The catalog</div>
            <h1 className="display h-xl" style={{ marginTop: 10 }}>
              Episodes
            </h1>
          </div>
          <p className="lede" style={{ margin: 0 }}>
            Filed by number and shelf, so you can find the one you want.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter by shelf">
          {FILTERS.map((s) => (
            <button key={s} className="chip" aria-pressed={shelf === s} onClick={() => setShelf(s)}>
              {s}
            </button>
          ))}
          <div className="field search">
            <label htmlFor="ep-q" className="sr-only">
              Search episodes
            </label>
            <input
              id="ep-q"
              type="search"
              placeholder="Search the catalog"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </div>
        <ul className="catalog">
          {list.map((ep) => (
            <EpisodeCard key={ep.no} ep={ep} />
          ))}
        </ul>
        {list.length === 0 && <p className="muted">No episodes on that shelf yet.</p>}
      </div>
    </Layout>
  );
}
