import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout, Rule } from "@/site/Layout";
import { Ledger } from "@/site/Ledger";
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
          (e.title + " " + e.summary).toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [topic, q],
  );
  return (
    <Layout>
      <section className="sm-hero">
        <div className="sm-wrap">
          <p className="sm-eyebrow">Episodes</p>
          <h1 className="sm-display sm-h1" style={{ margin: "22px 0 24px" }}>
            Every entry, in order.
          </h1>
          <p className="sm-lede">
            Filter by topic or search a word. The sample entries below are placeholders.
          </p>
          <div className="sm-filter">
            <div className="sm-chips" role="group" aria-label="Filter by topic">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <label>
              <span className="sm-eyebrow" style={{ display: "block" }}>
                Search
              </span>
              <input
                className="sm-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="A word or topic"
              />
            </label>
          </div>
          <Rule />
          <div style={{ height: 18 }} />
          {list.length ? (
            <Ledger items={list} />
          ) : (
            <p className="sm-empty">No entries match. Try another topic.</p>
          )}
        </div>
      </section>
    </Layout>
  );
}
