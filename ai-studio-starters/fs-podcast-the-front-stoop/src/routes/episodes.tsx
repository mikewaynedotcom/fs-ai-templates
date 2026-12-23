import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout } from "@/site/Layout";
import { BRAND } from "@/brand";
import { EPISODES, SUBJECTS, TOPICS } from "@/site/episodes";

export const Route = createFileRoute("/episodes")({
  head: () => ({
    meta: [{ title: `${EPISODES.length > 0 ? "Episodes" : "What we talk about"} · ${BRAND.name}` }],
  }),
  component: EPISODES.length > 0 ? Episodes : Topics,
});

/** Shown until the first episode is added to src/site/episodes.ts. */
function Topics() {
  return (
    <Layout>
      <div className="wrap">
        <div className="sheet reveal" style={{ paddingBottom: "1rem" }}>
          <div className="col c8">
            <p className="kicker">Topics</p>
            <h1 className="h1">What people talk about on the stoop.</h1>
          </div>
          <div className="col c4">
            <p style={{ margin: 0, color: "var(--ink-soft)" }}>
              Every block has its own version of these stories. If one of them sounds like a
              neighbor of yours, tell us about her.
            </p>
          </div>
        </div>
        <div style={{ marginTop: "1rem", borderTop: "1px solid var(--rule)" }}>
          {SUBJECTS.map((s, i) => (
            <article key={s.topic} className="ep">
              <div className="ep-no">{i + 1}</div>
              <div>
                <h2 className="h3">{s.title}</h2>
                <p>{s.summary}</p>
              </div>
              <div className="ep-side">
                <span className="sign brick">{s.topic}</span>
              </div>
            </article>
          ))}
        </div>
        <p style={{ padding: "2rem 0 3rem", margin: 0 }}>
          <Link to="/contact" className="btn brick">
            Suggest a guest
          </Link>
        </p>
      </div>
    </Layout>
  );
}

function Episodes() {
  const [topic, setTopic] = useState<string>("All");
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      EPISODES.filter(
        (e) =>
          (topic === "All" || e.topic === topic) &&
          (q.trim() === "" || `${e.title} ${e.summary}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [topic, q],
  );
  return (
    <Layout>
      <div className="wrap">
        <div className="sheet reveal" style={{ paddingBottom: "1rem" }}>
          <div className="col c8">
            <p className="kicker">The archive</p>
            <h1 className="h1">Every episode, filed by street and subject.</h1>
          </div>
          <div className="col c4">
            <p style={{ margin: 0, color: "var(--ink-soft)" }}>
              Pick a subject, or search for a word you remember from the story.
            </p>
          </div>
        </div>
        <div className="section-head">
          <h2>Browse</h2>
          <span className="byline">{list.length} shown</span>
        </div>
        <div className="filters" role="group" aria-label="Filter by topic">
          {["All", ...TOPICS].map((t) => (
            <button key={t} className="sign" aria-pressed={topic === t} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
        <label
          className="byline"
          htmlFor="ep-search"
          style={{ display: "block", marginBottom: ".4rem" }}
        >
          Search episodes
        </label>
        <input
          id="ep-search"
          className="search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try bakery, lease or choir"
        />
        <div style={{ marginTop: "1rem", borderTop: "1px solid var(--rule)" }}>
          {list.map((ep) => (
            <article key={ep.no} className="ep">
              <div className="ep-no">{String(ep.no).padStart(2, "0")}</div>
              <div>
                <h2 className="h3">{ep.title}</h2>
                <p>{ep.summary}</p>
              </div>
              <div className="ep-side">
                <span className="sign">{ep.street}</span>
                <span className="sign brick">{ep.topic}</span>
                <span>{ep.length}</span>
              </div>
            </article>
          ))}
          {list.length === 0 && (
            <p style={{ padding: "2rem 0" }}>
              Nothing matches yet. <Link to="/contact">Suggest that story.</Link>
            </p>
          )}
        </div>
        <div style={{ height: "3rem" }} />
      </div>
    </Layout>
  );
}
