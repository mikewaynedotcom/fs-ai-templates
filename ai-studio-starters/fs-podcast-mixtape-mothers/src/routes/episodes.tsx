import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BRAND } from "@/brand";
import { Layout } from "@/site/Layout";
import { JCard } from "@/site/JCard";
import { EPISODES, TOPICS } from "@/site/data";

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
          (q === "" || `${e.title} ${e.blurb}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [topic, q],
  );
  return (
    <Layout>
      <section className="mm-phero">
        <div className="mm-wrap">
          <p className="mm-eyebrow" style={{ color: "var(--mm-teal)" }}>
            The full catalogue
          </p>
          <h1 className="mm-d">Every tape so far.</h1>
          <p className="lede">
            These are sample episodes. Replace them in src/site/data.ts with your real titles,
            guests and run times.
          </p>
        </div>
      </section>
      <section className="mm-sec">
        <div className="mm-wrap">
          <div className="mm-filters" role="group" aria-label="Filter by topic">
            {TOPICS.map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
            <label className="sr-only" htmlFor="ep-search">
              Search episodes
            </label>
            <input
              id="ep-search"
              type="search"
              placeholder="Search episodes"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          {list.length === 0 ? (
            <p className="mm-placeholder">No episodes match that yet. Try another topic.</p>
          ) : (
            <div className="mm-jgrid">
              {list.map((e) => (
                <JCard key={e.n} ep={e} />
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="mm-sec mm-band-mustard">
        <div className="mm-wrap">
          <div className="mm-sec-head">
            <h2 className="mm-d">Tracklist view</h2>
            <p>The same catalogue, read like the back of a tape.</p>
          </div>
          <div className="mm-sides" style={{ marginTop: 0, background: "var(--mm-paper)" }}>
            {(["A", "B"] as const).map((s) => (
              <div className="mm-side" key={s}>
                <div className="mm-side-tag">
                  <h3 className="mm-d" style={{ fontSize: "2.4rem" }}>
                    Side {s}
                  </h3>
                  <small>{EPISODES.filter((e) => e.side === s).length} episodes</small>
                </div>
                <ol className="mm-tracks">
                  {EPISODES.filter((e) => e.side === s).map((e) => (
                    <li key={e.n}>
                      <span className="n">{String(e.n).padStart(2, "0")}</span>
                      <span className="t">
                        {e.title}
                        <small>{e.guest}</small>
                      </span>
                      <span className="rt">{e.runtime}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
