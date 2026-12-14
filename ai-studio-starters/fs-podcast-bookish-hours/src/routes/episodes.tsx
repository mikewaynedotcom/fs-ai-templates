import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import Layout, { EPISODES, EpisodeCard } from "@/site/Layout";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/episodes")({
  head: () => ({ meta: [{ title: `Episodes · ${BRAND.name}` }] }),
  component: Episodes,
});

const SHELVES = ["All shelves", ...Array.from(new Set(EPISODES.map((e) => e.shelf)))];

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
            Filed by number and shelf. The entries below are samples to replace with your own.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter by shelf">
          {SHELVES.map((s) => (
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
