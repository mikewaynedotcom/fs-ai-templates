import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Layout } from "@/site/Layout";
import { EPISODES, LATEST, TOPICS, pad } from "@/site/episodes";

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
        (!s || `${e.title} ${e.guest} ${e.summary}`.toLowerCase().includes(s)),
    );
  }, [topic, q]);
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap">
          <div className="fd-numeral is-right" data-num={pad(LATEST.n)}>
            <p className="fd-kicker">The archive</p>
            <h1 className="fd-h1">Every conversation, numbered.</h1>
            <p className="fd-lede" style={{ marginTop: 28 }}>
              Sample episodes are shown below as placeholders. Replace them in{" "}
              <em>src/site/episodes.ts</em>.
            </p>
          </div>
        </div>
      </section>
      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <div className="fd-filters" role="group" aria-label="Filter by topic">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                className="fd-chip"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
            <div className="fd-field fd-search">
              <label htmlFor="ep-q" className="fd-skip">
                Search episodes
              </label>
              <input
                id="ep-q"
                className="fd-input"
                placeholder="Search by guest or idea"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>
          <p aria-live="polite" style={{ color: "var(--fd-mute)", fontSize: 15 }}>
            {list.length} {list.length === 1 ? "episode" : "episodes"}
          </p>
          <ol className="fd-eps">
            {list.map((e) => (
              <li className="fd-ep" key={e.n}>
                <span className="fd-ep-n" aria-hidden="true">
                  {pad(e.n)}
                </span>
                <div>
                  <h3>
                    {e.title}
                    <span className="fd-tag">Sample</span>
                  </h3>
                  <p style={{ color: "var(--fd-paper)", marginBottom: 8 }}>{e.guest}</p>
                  <p>{e.summary}</p>
                </div>
                <div className="fd-ep-meta">
                  Episode {pad(e.n)}
                  <br />
                  {e.topic}
                  <br />
                  {e.length}
                </div>
              </li>
            ))}
          </ol>
          {list.length === 0 && (
            <p style={{ padding: "40px 0", color: "var(--fd-mute)" }}>
              No episodes match that yet. Try another topic.
            </p>
          )}
        </div>
      </section>
    </Layout>
  );
}
