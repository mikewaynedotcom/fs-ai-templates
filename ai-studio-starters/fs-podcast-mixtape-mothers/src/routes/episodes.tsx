import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BRAND } from "@/brand";
import { Layout } from "@/site/Layout";
import { JCard, QuestionCard } from "@/site/JCard";
import { EPISODES, SUBJECTS, TOPICS } from "@/site/data";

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
      <section className="mm-phero">
        <div className="mm-wrap">
          <p className="mm-eyebrow" style={{ color: "var(--mm-teal)" }}>
            Questions we ask
          </p>
          <h1 className="mm-d">What's on your tape?</h1>
          <p className="lede">
            Every guest builds a mixtape by answering questions like these. Read them slowly. You
            may find you already know your first track.
          </p>
        </div>
      </section>
      <section className="mm-sec">
        <div className="mm-wrap">
          <div className="mm-jgrid">
            {SUBJECTS.map((s, i) => (
              <QuestionCard key={s.title} item={s} n={i + 1} />
            ))}
          </div>
        </div>
      </section>
      <section className="mm-sec mm-band-mustard">
        <div className="mm-wrap">
          <h2 className="mm-d">Ready to share yours?</h2>
          <p style={{ maxWidth: "40ch" }}>
            Send us your first song and the story that goes with it. That is all a pitch needs.
          </p>
          <Link to="/contact" className="mm-btn">
            Pitch your mixtape
          </Link>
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
            Pick a subject, or search for the song you remember somebody mentioning.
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
