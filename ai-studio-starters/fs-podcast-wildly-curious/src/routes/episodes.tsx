import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import Layout, { Mark, Stamp } from "@/site/Layout";
import { EPISODES, QUESTIONS, TOPICS } from "@/site/episodes";
import { EpisodeRow, QuestionRow } from "@/site/Transcript";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/episodes")({
  head: () => ({
    meta: [
      { title: `${EPISODES.length > 0 ? "Episodes" : "Questions we follow"} · ${BRAND.name}` },
    ],
  }),
  component: EPISODES.length > 0 ? Episodes : Topics,
});

/** Shown until the first episode is added. */
function Topics() {
  return (
    <Layout>
      <section className="wc-hero">
        <div className="wc-wrap wc-grid">
          <div className="wc-hero-text" style={{ gridColumn: "1 / -1" }}>
            <p className="wc-eyebrow">
              <Stamp t="Questions" /> Plants, animals, water and weather
            </p>
            <h1 className="wc-display" style={{ fontSize: "clamp(52px, 8vw, 128px)" }}>
              Start with a good <Mark>question</Mark>.
            </h1>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap">
          <div className="wc-eps">
            {QUESTIONS.map((item, i) => (
              <QuestionRow key={item.title} item={item} n={i + 1} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Episodes() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return EPISODES.filter(
      (e) =>
        (topic === "All" || e.topic === topic) &&
        (!s || e.title.toLowerCase().includes(s) || e.quote.toLowerCase().includes(s)),
    );
  }, [topic, q]);
  return (
    <Layout>
      <section className="wc-hero">
        <div className="wc-wrap wc-grid">
          <div className="wc-hero-text" style={{ gridColumn: "1 / -1" }}>
            <p className="wc-eyebrow">
              <Stamp t={`${EPISODES.length} episodes`} /> Newest first
            </p>
            <h1 className="wc-display" style={{ fontSize: "clamp(52px, 8vw, 128px)" }}>
              Every <Mark>episode</Mark>, by the minute.
            </h1>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap">
          <div className="wc-field" style={{ marginBottom: 24 }}>
            <label htmlFor="ep-search">Search titles and transcripts</label>
            <input
              id="ep-search"
              className="wc-input wc-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try moss, river or dawn"
            />
          </div>
          <div className="wc-filters" role="group" aria-label="Filter by topic">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                className="wc-chip"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="wc-eps" aria-live="polite">
            {list.map((ep) => (
              <EpisodeRow key={ep.n} ep={ep} />
            ))}
            {list.length === 0 && (
              <p style={{ padding: "32px 0" }}>Nothing matches yet. Try another word.</p>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
