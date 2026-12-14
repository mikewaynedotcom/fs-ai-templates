import { Link } from "@tanstack/react-router";
import { Layout } from "../Layout";
import { RunSheet } from "../RunSheet";
import { TALKS } from "../talks";

export default function Talks() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-meta">
            <span>03 / Talks</span>
            <span>{TALKS.length} sessions, timed to the minute</span>
          </div>
          <h1 className="display">
            Four talks. <em>Every minute accounted for.</em>
          </h1>
          <div className="hero-foot">
            <p className="lede">
              Each session comes with its run sheet. Lengths can flex to your agenda, and every talk
              can be delivered in person or virtually.
            </p>
          </div>
        </div>
      </section>
      <div className="wrap">
        {TALKS.map((t, i) => (
          <article className="talk" id={t.slug} key={t.slug}>
            <div className="talk-n">0{i + 1}</div>
            <div className="talk-main">
              <h2 className="h2">{t.title}</h2>
              <p className="lede">{t.promise}</p>
              <dl>
                <dt>For</dt>
                <dd>{t.forWho}</dd>
                <dt>Formats</dt>
                <dd>{t.formats}</dd>
              </dl>
              <p style={{ marginTop: 28 }}>
                <Link to="/book" className="btn-line">
                  Ask about this talk
                </Link>
              </p>
            </div>
            <div className="talk-sheet">
              <RunSheet talk={t} />
            </div>
          </article>
        ))}
      </div>
      <section className="bandcta">
        <div className="wrap grid">
          <div className="sec-head" style={{ color: "#cfccc6" }}>
            <b>05</b>
            <span>Custom</span>
          </div>
          <div className="sec-body">
            <h2 className="h2">Need a different length or theme?</h2>
            <p className="p">Tell me your agenda and I'll build a run sheet around it.</p>
            <Link to="/book" className="btn">
              Start an inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
