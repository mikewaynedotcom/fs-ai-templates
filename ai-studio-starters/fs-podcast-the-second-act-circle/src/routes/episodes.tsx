import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BRAND } from "@/brand";
import { Layout, Split } from "@/site/Layout";
import { EPISODES, TOPICS } from "@/site/episodes-data";

export const Route = createFileRoute("/episodes")({
  head: () => ({ meta: [{ title: `Episodes · ${BRAND.name}` }] }),
  component: Episodes,
});

function Episodes() {
  const [topic, setTopic] = useState<string>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return EPISODES.filter(
      (e) =>
        (topic === "All" || e.topic === topic) &&
        (!s || e.title.toLowerCase().includes(s) || e.summary.toLowerCase().includes(s)),
    );
  }, [topic, q]);

  return (
    <Layout>
      <header className="sa-page-hero">
        <div>
          <p className="sa-kicker">Episodes</p>
          <h1 className="sa-display">Every conversation so far.</h1>
        </div>
        <p className="sa-lede">
          The episodes below are samples. Replace them with your own, or connect your feed.
        </p>
      </header>
      <Split kicker="Browse" title="Find an episode">
        <div className="sa-filter" role="group" aria-label="Filter by topic">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              className="sa-chip"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <label
          htmlFor="ep-search"
          className="sa-legend"
          style={{ display: "block", marginBottom: "0.4rem" }}
        >
          Search episodes
        </label>
        <input
          id="ep-search"
          className="sa-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try money or school"
        />
        <p aria-live="polite" style={{ fontSize: "0.9rem", color: "var(--sa-plum-soft)" }}>
          {list.length} {list.length === 1 ? "episode" : "episodes"}
        </p>
        <div>
          {list.map((e) => (
            <article key={e.no} className="sa-ep">
              <span className="sa-ep-no">{String(e.no).padStart(2, "0")}</span>
              <div>
                <span className="sa-tag">{e.topic}</span>
                <h2 className="sa-h3" style={{ fontSize: "1.45rem" }}>
                  {e.title}
                </h2>
                <p>{e.summary}</p>
              </div>
              <span className="sa-ep-meta">{e.minutes} min</span>
            </article>
          ))}
          {list.length === 0 && <p>No episodes match that yet.</p>}
        </div>
      </Split>
    </Layout>
  );
}
