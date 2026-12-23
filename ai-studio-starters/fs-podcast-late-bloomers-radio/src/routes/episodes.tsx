import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout, Wave } from "@/site/Layout";
import { EPISODES, SUBJECTS, TOPICS } from "@/site/episodes";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/episodes")({
  head: () => ({
    meta: [{ title: `${EPISODES.length > 0 ? "Episodes" : "What we talk about"} · ${BRAND.name}` }],
  }),
  component: EPISODES.length > 0 ? Episodes : Subjects,
});

/** Shown until the first episode is added to src/site/episodes.ts. */
function Subjects() {
  return (
    <Layout>
      <section className="lb-page-head">
        <p className="lb-kicker">Topics</p>
        <h1 className="lb-display lb-display-sm">What we talk about.</h1>
        <p className="lb-lede">
          Every conversation starts with one woman and the work she left. These are the subjects we
          keep coming back to.
        </p>
      </section>
      <Wave className="lb-rule" />
      <ol className="lb-spine lb-spine-full">
        {SUBJECTS.map((s, i) => (
          <li key={s.topic} className="lb-spine-item">
            <span className="lb-spine-n">{i + 1}</span>
            <div>
              <p className="lb-spine-topic">{s.topic}</p>
              <h2 className="lb-spine-title">{s.title}</h2>
              <p className="lb-spine-sum">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <section className="lb-notes">
        <Link to="/contact" className="lb-arrow">
          Tell us your story
        </Link>
      </section>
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
          (q === "" ||
            `${e.title} ${e.guest} ${e.summary}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [topic, q],
  );
  return (
    <Layout>
      <section className="lb-page-head">
        <p className="lb-kicker">Episodes</p>
        <h1 className="lb-display lb-display-sm">Every second act, in order.</h1>
        <p className="lb-lede">Search by guest, or pick the subject you need today.</p>
      </section>
      <div className="lb-filters">
        <div className="lb-chips" role="group" aria-label="Filter by topic">
          {TOPICS.map((t) => (
            <button
              key={t}
              className={`lb-chip ${topic === t ? "is-on" : ""}`}
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="lb-field lb-search">
          <span>Search</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Guest, topic or word"
          />
        </label>
      </div>
      <Wave className="lb-rule" />
      <ol className="lb-spine lb-spine-full">
        {list.map((e) => (
          <li key={e.n} className="lb-spine-item">
            <span className="lb-spine-n">{String(e.n).padStart(2, "0")}</span>
            <div>
              <p className="lb-spine-topic">{e.topic}</p>
              <h2 className="lb-spine-title">{e.title}</h2>
              <p className="lb-spine-meta">
                {e.guest} · {e.minutes} min
              </p>
              <p className="lb-spine-sum">{e.summary}</p>
            </div>
          </li>
        ))}
        {list.length === 0 && (
          <li className="lb-empty">No episodes match. Try another topic or word.</li>
        )}
      </ol>
    </Layout>
  );
}
