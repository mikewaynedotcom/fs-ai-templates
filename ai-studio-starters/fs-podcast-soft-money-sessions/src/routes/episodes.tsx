import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layout, Rule } from "@/site/Layout";
import { Ledger, SubjectLedger } from "@/site/Ledger";
import { EPISODES, TOPICS } from "@/site/episodes";
import { BRAND } from "@/brand";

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
      <section className="sm-hero">
        <div className="sm-wrap">
          <p className="sm-eyebrow">Topics</p>
          <h1 className="sm-display sm-h1" style={{ margin: "22px 0 24px" }}>
            What we talk about.
          </h1>
          <p className="sm-lede" style={{ marginBottom: 40 }}>
            Each conversation stays with one money question until it feels settled. These are the
            questions the show is built around.
          </p>
          <Rule />
          <div style={{ height: 18 }} />
          <SubjectLedger />
        </div>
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
          <p className="sm-lede">Filter by topic, or search for the word on your mind.</p>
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
