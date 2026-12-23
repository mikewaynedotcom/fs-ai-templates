import { Link } from "@tanstack/react-router";
import type { Episode, QUESTIONS } from "./episodes";

function highlight(text: string, marks: string[]) {
  const parts: (string | { m: string })[] = [text];
  for (const m of marks) {
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (typeof p !== "string") continue;
      const at = p.indexOf(m);
      if (at < 0) continue;
      parts.splice(i, 1, p.slice(0, at), { m }, p.slice(at + m.length));
      break;
    }
  }
  return parts.map((p, i) =>
    typeof p === "string" ? (
      p
    ) : (
      <mark key={i} className="wc-mark">
        {p.m}
      </mark>
    ),
  );
}

export function EpisodeRow({ ep }: { ep: Episode }) {
  return (
    <article className="wc-ep wc-grid">
      <div className="wc-ep-meta">
        <span className="wc-stamp">{ep.stamp}</span>
        <span>Ep. {ep.n}</span>
        <span>{ep.topic}</span>
        <span>{ep.length}</span>
      </div>
      <div className="wc-ep-body">
        <h3>{ep.title}</h3>
        <blockquote>
          <p>“{highlight(ep.quote, ep.marks)}”</p>
        </blockquote>
        <div className="wc-ep-player" aria-hidden="true">
          <span className="wc-play" />
          <span className="wc-track">
            <span style={{ width: "26%" }} />
          </span>
          <span className="wc-stamp">{ep.stamp}</span>
        </div>
        <Link to="/contact" className="wc-textlink">
          Ask about this episode
        </Link>
      </div>
    </article>
  );
}

/** A question the show follows, set like a transcript entry. Used until episodes are published. */
export function QuestionRow({ item, n }: { item: (typeof QUESTIONS)[number]; n: number }) {
  return (
    <article className="wc-ep wc-grid">
      <div className="wc-ep-meta">
        <span className="wc-stamp">Q{n}</span>
        <span>{item.topic}</span>
      </div>
      <div className="wc-ep-body">
        <h3>{item.title}</h3>
        <p>{item.note}</p>
        <Link to="/contact" className="wc-textlink">
          Send us your question
        </Link>
      </div>
    </article>
  );
}
