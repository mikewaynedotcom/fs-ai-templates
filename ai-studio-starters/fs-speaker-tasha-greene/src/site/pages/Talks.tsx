import { Layout, Ticker, TicketCTA } from "../Layout";
import { TALKS } from "../talks-data";

export default function Talks() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <span className="kicker">Keynotes and workshops</span>
          <h1 className="disp">
            Four talks.
            <br />
            <em>One&nbsp;ask.</em>
          </h1>
          <p className="lede" style={{ margin: "32px 0 48px" }}>
            Each one is shaped to your theme and time slot. Every format ends with something your
            audience can use on their next sales call.
          </p>
        </div>
      </section>
      <Ticker />
      <section className="band">
        <div className="wrap">
          <ol className="talks">
            {TALKS.map((t, i) => (
              <li className="talk" key={t.title}>
                <span className="no">0{i + 1}</span>
                <div>
                  <h2 className="disp" style={{ fontSize: "clamp(40px, 5.4vw, 84px)" }}>
                    {t.title}
                  </h2>
                  <p>{t.promise}</p>
                </div>
                <dl className="meta">
                  <dt>Who it's for</dt>
                  <dd>{t.forWho}</dd>
                  <dt>Formats</dt>
                  <dd className="chips">
                    {t.formats.map((f) => (
                      <span className="chip" key={f}>
                        {f}
                      </span>
                    ))}
                  </dd>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band black">
        <div className="wrap grid3">
          <div>
            <h2 className="disp h3">Keynote</h2>
            <p>30 to 60 minutes on the main stage, with time for questions.</p>
          </div>
          <div>
            <h2 className="disp h3">Workshop</h2>
            <p>Half day or full day, hands-on, with practice in pairs and worksheets.</p>
          </div>
          <div>
            <h2 className="disp h3">Virtual</h2>
            <p>45 to 90 minutes live online, built for camera and chat.</p>
          </div>
        </div>
      </section>
      <section className="band red">
        <div className="wrap">
          <TicketCTA bg="var(--tomato)" />
        </div>
      </section>
    </Layout>
  );
}
