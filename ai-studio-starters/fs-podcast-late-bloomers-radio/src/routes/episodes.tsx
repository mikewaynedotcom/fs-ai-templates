import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout, Wave } from "@/site/Layout";
import { EPISODES, TOPICS } from "@/site/episodes";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/episodes")({
  head: () => ({ meta: [{ title: `Episodes · ${BRAND.name}` }] }),
  component: Episodes,
});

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
        <p className="lb-lede">
          These are sample episodes to show the layout. Replace them with your own.
        </p>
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
