import { Link } from "@tanstack/react-router";
import type { Episode, SUBJECTS } from "./data";

export function JCard({ ep }: { ep: Episode }) {
  return (
    <Link to="/episodes" className={`mm-jcard c-${ep.color}`}>
      <div className="mm-jspine" aria-hidden="true">
        <span>Ep {ep.n}</span>
        <span>Side {ep.side}</span>
      </div>
      <div className="mm-jbody">
        <p className="mm-eyebrow" style={{ margin: 0 }}>
          {ep.topic}
        </p>
        <h3>{ep.title}</h3>
        <p>{ep.blurb}</p>
        <div className="mm-jmeta">
          <span>{ep.guest}</span>
          <span>{ep.runtime}</span>
        </div>
      </div>
    </Link>
  );
}

/** A question the show asks its guests, drawn as a tape. Used until episodes are published. */
export function QuestionCard({ item, n }: { item: (typeof SUBJECTS)[number]; n: number }) {
  return (
    <Link to="/contact" className={`mm-jcard c-${item.color}`}>
      <div className="mm-jspine" aria-hidden="true">
        <span>Track {n}</span>
        <span>Side {item.side}</span>
      </div>
      <div className="mm-jbody">
        <p className="mm-eyebrow" style={{ margin: 0 }}>
          {item.topic}
        </p>
        <h3>{item.title}</h3>
        <p>{item.blurb}</p>
        <div className="mm-jmeta">
          <span>Answer this one</span>
        </div>
      </div>
    </Link>
  );
}
