import { Link } from "@tanstack/react-router";
import { Layout, Cue } from "../Layout";
import { TALKS } from "../talks";
import { Photo } from "@/lib/Photo";

export default function Home() {
  return (
    <Layout>
      <section className="hero" aria-labelledby="h-home">
        <Cue n="01" title="House lights down" note="Speaker enters stage left." />
        <h1 id="h-home" className="h-xl">
          Leadership that holds <em>when the room</em> gets hard.
        </h1>
        <div className="hero-meta">
          <span className="kick">Keynote speaker for women leaders</span>
          <p className="lede">
            Celeste Ward-Ames speaks on steady leadership and resilience for women who carry teams,
            budgets and other people's worry at the same time.
          </p>
          <p style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 28 }}>
            <Link to="/book" className="btn">
              Check her availability
            </Link>
            <Link to="/talks" className="btn btn-line">
              See the talks
            </Link>
          </p>
        </div>
        <div className="hero-aside">
          <figure style={{ margin: 0 }}>
            <Photo
              name="celeste-stage.webp"
              alt="Celeste Ward-Ames speaking on a dimly lit stage"
              style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover", display: "block" }}
            />
            <figcaption
              className="muted"
              style={{
                fontSize: 12,
                marginTop: 10,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Placeholder portrait · replace with her own photo
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-intro">
        <Cue n="02" title="Opening line" note="Hold for the room to settle." />
        <div className="body-n">
          <h2 id="h-intro" className="h-l" style={{ marginBottom: 28 }}>
            For the woman everyone looks to.
          </h2>
          <p className="drop lede">
            Most leadership talks ask women to do more. Celeste's talks start somewhere else: with
            the person at the front of the room, how she carries pressure, and how her steadiness
            spreads to the team behind her. Planners book her when they want an audience to leave
            calmer, clearer and ready to lead on Monday morning.
          </p>
          <Link to="/about" className="more" style={{ color: "var(--oxblood)" }}>
            Read her story
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-talks">
        <Cue n="03" title="Featured talks" note="Four pieces in the repertoire." />
        <div className="body">
          <h2 id="h-talks" className="h-l" style={{ marginBottom: 36 }}>
            Signature talks
          </h2>
          <ol className="ledger">
            {TALKS.slice(0, 3).map((t) => (
              <li key={t.title}>
                <span className="no">{t.no}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p className="promise">{t.promise}</p>
                  <Link to="/talks" className="more">
                    Formats and audiences
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-proof">
        <Cue n="04" title="Audience voices" note="Real words only." />
        <div className="body">
          <h2 id="h-proof" className="h-m" style={{ marginBottom: 24 }}>
            What planners say
          </h2>
          <div className="two">
            <div className="ph">
              <strong>Add a real client quote here</strong>A sentence from an event planner, with
              her name, role and event.
            </div>
            <div className="ph">
              <strong>Add past events here</strong>List organizations and conferences she has spoken
              for, once confirmed.
            </div>
          </div>
        </div>
      </section>

      <section
        className="sec band"
        aria-labelledby="h-book"
        style={{
          marginInline: "calc(-1 * clamp(20px, 5vw, 72px))",
          paddingInline: "clamp(20px, 5vw, 72px)",
        }}
      >
        <Cue n="05" title="Curtain call" note="Bring her to your event." />
        <div className="body-n">
          <h2 id="h-book" className="h-l" style={{ marginBottom: 20 }}>
            Bring her to your event.
          </h2>
          <p className="lede" style={{ color: "var(--bone)" }}>
            Share your date, audience and format. Her team replies within two business days with
            availability and next steps.
          </p>
          <Link to="/book" className="btn" style={{ marginTop: 16 }}>
            Send a booking inquiry
          </Link>
        </div>
      </section>
    </Layout>
  );
}
