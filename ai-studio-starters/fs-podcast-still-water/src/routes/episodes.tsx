import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import Layout from "@/site/Layout";
import { BRAND } from "@/brand";
import { EPISODES, TOPICS } from "@/site/episodes";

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
          (q === "" || e.title.toLowerCase().includes(q.toLowerCase())),
      ),
    [topic, q],
  );
  return (
    <Layout>
      <section className="sw-row">
        <p className="sw-note">
          Episodes
          <i>Sample list, replace with yours</i>
        </p>
        <div className="sw-main">
          <h1>
            Every <em>episode</em>.
          </h1>
          <p className="sw-lede">Find a quiet half hour by topic, or search by title.</p>
          <div className="sw-field" style={{ marginTop: "2rem" }}>
            <label htmlFor="ep-q">Search episodes</label>
            <input id="ep-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="sw-filters" role="group" aria-label="Filter by topic">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                className="sw-chip"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <ul className="sw-eps" style={{ marginTop: "2.5rem" }}>
            {list.map((e) => (
              <li key={e.n} className="sw-ep">
                <span className="sw-ep-num">{e.n}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p className="sw-ep-meta">
                    {e.topic} · {e.minutes} min
                  </p>
                  <p style={{ marginTop: ".6rem" }}>{e.summary}</p>
                </div>
              </li>
            ))}
            {list.length === 0 ? (
              <li className="sw-ep">
                <span />
                <p>No episodes match yet.</p>
              </li>
            ) : null}
          </ul>
        </div>
      </section>
    </Layout>
  );
}
