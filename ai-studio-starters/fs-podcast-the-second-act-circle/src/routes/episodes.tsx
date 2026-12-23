import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BRAND } from "@/brand";
import { Layout, Split } from "@/site/Layout";
import { EPISODES, SUBJECTS, TOPICS } from "@/site/episodes-data";

export const Route = createFileRoute("/episodes")({
  head: () => ({
    meta: [{ title: `${EPISODES.length > 0 ? "Episodes" : "What we talk about"} · ${BRAND.name}` }],
  }),
  component: EPISODES.length > 0 ? Episodes : Topics,
});

/** Shown until the first episode is added. */
function Topics() {
  return (
    <Layout>
      <header className="sa-page-hero">
        <div>
          <p className="sa-kicker">Topics</p>
          <h1 className="sa-display">What we talk about.</h1>
        </div>
        <p className="sa-lede">
          Every conversation helps with some part of beginning again. Start with the one on your
          mind.
        </p>
      </header>
      <Split kicker="On the show" title="Five places to begin">
        <div>
          {SUBJECTS.map((s, i) => (
            <article key={s.topic} className="sa-ep">
              <span className="sa-ep-no">{i + 1}</span>
              <div>
                <span className="sa-tag">{s.topic}</span>
                <h2 className="sa-h3" style={{ fontSize: "1.45rem" }}>
                  {s.title}
                </h2>
                <p>{s.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </Split>
    </Layout>
  );
}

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
        <p className="sa-lede">Pick the subject you need today, or search for a word.</p>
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
