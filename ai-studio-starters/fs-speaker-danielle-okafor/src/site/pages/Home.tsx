import { Link } from "@tanstack/react-router";
import { Layout, Ph } from "../Layout";
import { TALKS } from "../talks";
import { Photo } from "@/lib/Photo";

export default function Home() {
  return (
    <Layout folio="Folio 01 · Opening balance">
      <div className="wrap">
        <section className="hero">
          <div className="hero-copy">
            <p className="kick">Speaker · Financial confidence for women</p>
            <h1>
              Money, said out loud and <em>kept in order.</em>
            </h1>
            <p className="lede">
              Danielle Okafor helps women look at their finances with clear eyes and talk about them
              without flinching. Her keynotes and workshops leave a room with one page of numbers
              each person understands.
            </p>
            <div className="btns">
              <Link to="/book" className="btn">
                Bring her to your event
              </Link>
              <Link to="/talks" className="btn ghost">
                See the talks
              </Link>
            </div>
          </div>
          <aside className="hero-ledger">
            <div className="photo">
              <Photo
                name="danielle-desk.webp"
                alt="Danielle Okafor at a desk with an open ledger book"
              />
            </div>
            <table className="ledger-mini">
              <tbody>
                <tr>
                  <td>Keynotes and workshops</td>
                  <td>04</td>
                </tr>
                <tr>
                  <td>Formats</td>
                  <td>In person · Virtual</td>
                </tr>
                <tr>
                  <td>Based in</td>
                  <td>Atlanta, GA</td>
                </tr>
              </tbody>
            </table>
          </aside>
        </section>

        <section className="section">
          <div className="sec-head">
            <span className="no">No. 01</span>
            <h2>Signature talks</h2>
            <span className="tot">4 entries</span>
          </div>
          {TALKS.map((t) => (
            <article className="entry" key={t.no}>
              <span className="no">{t.no}</span>
              <h3>{t.title}</h3>
              <p>{t.promise}</p>
              <Link to="/talks" className="fig">
                Details
              </Link>
            </article>
          ))}
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <span className="no">No. 02</span>
            <h2>Notes from past rooms</h2>
            <span className="tot">Pending</span>
          </div>
          <div className="two" style={{ marginTop: 24 }}>
            <Ph label="Placeholder">
              Add a real client quote here, with the planner's name, role and event.
            </Ph>
            <Ph label="Placeholder">Add past events here: organization, year and audience.</Ph>
          </div>
        </section>
      </div>

      <section className="band">
        <div className="wrap">
          <span className="no">No. 03</span>
          <h2>Planning a conference, retreat or benefits week?</h2>
          <div>
            <p>
              Send the date, the room and what your audience is carrying. Danielle replies within
              two business days.
            </p>
            <Link to="/book" className="btn">
              Start a booking inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
