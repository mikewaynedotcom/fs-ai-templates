import { Link } from "@tanstack/react-router";
import type { Episode } from "./data";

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
