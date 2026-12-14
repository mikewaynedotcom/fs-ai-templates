import { Layout, Placeholder, TicketCTA } from "../Layout";
import { Photo } from "@/lib/Photo";

const VALUES = [
  {
    t: "Say the number",
    d: "Founders lose money in the pause before the price. We practice saying it clearly until it feels normal.",
  },
  {
    t: "Useful by Monday",
    d: "Every idea comes with words to use or a step to take on the next sales call.",
  },
  {
    t: "Every seat counts",
    d: "First-time founders and seasoned owners both leave with something they can use.",
  },
];

export default function About() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <span className="kicker">About Tasha</span>
          <h1 className="disp">
            I learned
            <br />
            to sell <em>scared.</em>
          </h1>
        </div>
        <div
          className="wrap split"
          style={{
            borderTop: "3px solid var(--ink)",
            marginTop: 40,
            paddingTop: 48,
            paddingBottom: 72,
          }}
        >
          <div>
            <Photo name="about.webp" alt="Portrait of Tasha Greene" className="photo" />
            <p style={{ fontSize: 15, fontStyle: "italic", marginTop: 10 }}>
              Placeholder portrait. Replace with a real headshot.
            </p>
          </div>
          <div className="prose">
            <p style={{ fontSize: 26, lineHeight: 1.35 }}>
              My first business almost closed because I could not say my price out loud. I would
              explain, discount and apologize before anyone had a chance to say yes.
            </p>
            <p>
              So I got practical. I studied the people who sold well, wrote down what they actually
              said, and practiced it on every call. Sales stopped feeling like a performance and
              started feeling like a conversation.
            </p>
            <p>
              Now I teach that to rooms full of women founders. I keep the energy high because
              selling takes nerve, and nerve is easier to find in a room that is cheering for you.
            </p>
            <Placeholder title="Placeholder bio facts">
              Add real details here: years in business, companies founded, where you are based, and
              anything you want planners to know. Do not publish until these are true.
            </Placeholder>
          </div>
        </div>
      </section>
      <section className="band black">
        <div className="wrap">
          <span className="kicker" style={{ color: "var(--tomato)" }}>
            What I believe
          </span>
          <div className="grid3">
            {VALUES.map((v) => (
              <div key={v.t}>
                <h2 className="disp h3">{v.t}</h2>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <span className="kicker">For event planners</span>
            <h2 className="disp h2">How we work together</h2>
          </div>
          <ol className="talks" style={{ borderTopWidth: 3 }}>
            {[
              [
                "Intro call",
                "Twenty minutes on your event, your audience and what you want them to leave with.",
              ],
              [
                "Written proposal",
                "Session outline, format, timing and fee, in one page you can share with your team.",
              ],
              [
                "Prep call",
                "A few weeks out we walk through the run of show, AV and any last changes.",
              ],
              [
                "Event day",
                "She arrives early, checks the room and stays for questions after the session.",
              ],
            ].map(([t, d], i) => (
              <li className="talk" key={t} style={{ gridTemplateColumns: "70px 1fr" }}>
                <span className="no" style={{ fontSize: 48 }}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="disp" style={{ fontSize: 40 }}>
                    {t}
                  </h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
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
