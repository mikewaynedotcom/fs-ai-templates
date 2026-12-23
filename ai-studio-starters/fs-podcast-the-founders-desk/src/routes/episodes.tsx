import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Layout } from "@/site/Layout";
import { EPISODES, SUBJECTS, TOPICS, pad } from "@/site/episodes";

export const Route = createFileRoute("/episodes")({
  head: () => ({
    meta: [{ title: `${EPISODES.length > 0 ? "Episodes" : "Questions we ask"} · ${BRAND.name}` }],
  }),
  component: EPISODES.length > 0 ? Episodes : Topics,
});

/** Shown until the first episode is added. */
function Topics() {
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap">
          <div className="fd-numeral is-right" data-num={pad(SUBJECTS.length)}>
            <p className="fd-kicker">Questions we ask</p>
            <h1 className="fd-h1">What we ask founders.</h1>
            <p className="fd-lede" style={{ marginTop: 28 }}>
              Every guest gets asked about the decisions behind the work. If one of these is keeping
              you up at night, you are in good company.
            </p>
          </div>
        </div>
      </section>
      <section className="fd-sec is-tight">
        <div className="fd-wrap">
          <ol className="fd-eps">
            {SUBJECTS.map((s, i) => (
              <li className="fd-ep" key={s.topic}>
                <span className="fd-ep-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </div>
                <div className="fd-ep-meta">{s.topic}</div>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 40 }}>
            <Link to="/contact" className="fd-btn">
              Suggest a guest
            </Link>
          </p>
        </div>
      </section>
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
        (!s || `${e.title} ${e.guest} ${e.summary}`.toLowerCase().includes(s)),
    );
  }, [topic, q]);
  return (
    <Layout>
      <section className="fd-hero">
        <div className="fd-wrap">
          <div className="fd-numeral is-right" data-num={pad(EPISODES[0]?.n ?? 1)}>
            <p className="fd-kicker">The archive</p>
            <h1 className="fd-h1">Every conversation, numbered.</h1>
            <p className="fd-lede" style={{ marginTop: 28 }}>
              Pick a subject, or search by guest.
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
                  <h3>{e.title}</h3>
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
