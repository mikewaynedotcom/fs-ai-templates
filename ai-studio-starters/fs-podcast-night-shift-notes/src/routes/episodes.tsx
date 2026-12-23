import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Band, Layout } from "@/site/Layout";
import { BRAND } from "@/brand";
import { EPISODES, SUBJECTS, TOPICS } from "@/site/episodes";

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
      <Band time="19:00" label="Topics">
        <p className="ns-eyebrow">On the show</p>
        <h1 className="ns-display ns-h2" style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
          What we talk about.
        </h1>
        <p className="ns-muted ns-prose">
          The parts of night work that rarely make it into the training manual.
        </p>
        <ul className="ns-eps">
          {SUBJECTS.map((s, i) => (
            <li key={s.topic} className="ns-ep">
              <span className="ns-ep-no">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </div>
              <span className="ns-tag">{s.topic}</span>
            </li>
          ))}
        </ul>
      </Band>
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
          (q === "" || `${e.title} ${e.summary}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [topic, q],
  );
  return (
    <Layout>
      <Band time="19:00" label="Episodes">
        <p className="ns-eyebrow">Every episode</p>
        <h1 className="ns-display ns-h2" style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
          The full schedule.
        </h1>
        <p className="ns-muted ns-prose">Pick a subject, or search for a word you remember.</p>
        <div className="ns-field" style={{ maxWidth: "26rem", marginTop: "1.5rem" }}>
          <label htmlFor="ep-q">Search episodes</label>
          <input
            id="ep-q"
            className="ns-input"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="ns-filters" role="group" aria-label="Filter by topic">
          {["All", ...TOPICS].map((t) => (
            <button
              key={t}
              type="button"
              className="ns-chip"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <ul className="ns-eps">
          {list.map((e) => (
            <li key={e.no} className="ns-ep">
              <span className="ns-ep-no">No. {e.no}</span>
              <div>
                <h3>{e.title}</h3>
                <p>
                  {e.summary} · {e.length}
                </p>
              </div>
              <span className="ns-tag">{e.topic}</span>
            </li>
          ))}
        </ul>
        {list.length === 0 && (
          <p className="ns-muted" role="status">
            No episodes match that yet.
          </p>
        )}
      </Band>
    </Layout>
  );
}
