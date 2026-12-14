import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Photo } from "@/lib/Photo";
import { Layout } from "@/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="mm-phero">
        <div className="mm-wrap">
          <p className="mm-eyebrow" style={{ color: "var(--mm-teal)" }}>
            About the host
          </p>
          <h1 className="mm-d">Hi, I'm {BRAND.host}.</h1>
          <p className="lede">
            Write two sentences here about who you are, how many children you are raising, and the
            first tape you ever made.
          </p>
        </div>
      </section>
      <section className="mm-sec">
        <div className="mm-wrap mm-two">
          <div>
            <Photo
              name="tapes-flatlay.webp"
              alt="Cassette tapes and a notebook on a linen cloth"
              width={1536}
              height={1024}
              style={{ width: "100%", border: "2px solid var(--mm-ink)", display: "block" }}
            />
            <div className="mm-placeholder" style={{ marginTop: "1rem" }}>
              Add a real portrait of the host here.
            </div>
          </div>
          <div className="mm-prose">
            <h2
              className="mm-d"
              style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", marginBottom: "1.5rem" }}
            >
              Why this show exists
            </h2>
            <p>
              Most of us can name the song that was playing when everything changed. The first night
              home with a baby. The drive after a hard diagnosis. The kitchen on a Saturday when the
              kids were small.
            </p>
            <p>
              {BRAND.name} sits with one mother at a time and asks her to build a mixtape of those
              moments. Then we talk about the life that sits around each track.
            </p>
            <p>
              Replace this paragraph with your own story: what you do outside the show, where you
              live, and what you hope listeners carry away.
            </p>
          </div>
        </div>
      </section>
      <section className="mm-sec mm-band-teal">
        <div className="mm-wrap">
          <div className="mm-sides" style={{ marginTop: 0, borderColor: "var(--mm-paper)" }}>
            <div className="mm-side">
              <div className="mm-side-tag">
                <h2 className="mm-d">Side A</h2>
                <small>How an episode works</small>
              </div>
              <ol className="mm-tracks">
                <li>
                  <span className="n">01</span>
                  <span className="t">The guest picks six songs</span>
                  <span className="rt">Before</span>
                </li>
                <li>
                  <span className="n">02</span>
                  <span className="t">We record one long conversation</span>
                  <span className="rt">Day of</span>
                </li>
                <li>
                  <span className="n">03</span>
                  <span className="t">The playlist goes out with the episode</span>
                  <span className="rt">After</span>
                </li>
              </ol>
            </div>
            <div
              className="mm-side"
              style={{ background: "transparent", borderColor: "var(--mm-paper)" }}
            >
              <div className="mm-side-tag">
                <h2 className="mm-d">Side B</h2>
                <small>Want to be a guest?</small>
              </div>
              <p>Every guest is a mother with a story and a stack of songs. Fame is optional.</p>
              <Link to="/contact" className="mm-btn" style={{ marginTop: "1rem" }}>
                Pitch your mixtape
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
