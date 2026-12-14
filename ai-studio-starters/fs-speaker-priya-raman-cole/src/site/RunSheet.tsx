import { toMin, type Talk } from "./talks";

// Signature detail: the talk outline as a run sheet, with a slim progress rule
// that shows each segment's share of the running time.
export function RunSheet({ talk, compact = false }: { talk: Talk; compact?: boolean }) {
  const rows = compact ? talk.segments.slice(0, 3) : talk.segments;
  return (
    <div className="rs" aria-label={`Run sheet for ${talk.title}`}>
      <div className="rs-head">
        <span>Run sheet</span>
        <span>{talk.total} min</span>
      </div>
      <div className="rs-track" aria-hidden="true">
        {talk.segments.map(([t], i) => {
          const start = toMin(t);
          const next = talk.segments[i + 1];
          const end = next ? toMin(next[0]) : talk.total;
          return (
            <span
              key={t}
              className={i === 0 ? "on" : ""}
              style={{
                left: `${(start / talk.total) * 100}%`,
                width: `calc(${((end - start) / talk.total) * 100}% - 3px)`,
              }}
            />
          );
        })}
      </div>
      {rows.map(([t, what], i) => {
        const next = talk.segments[i + 1];
        const len = Math.round((next ? toMin(next[0]) : talk.total) - toMin(t));
        return (
          <div className="rs-row" key={t}>
            <span className="rs-t">{t}</span>
            <span className="rs-what">{what}</span>
            <span className="rs-len">{len} min</span>
          </div>
        );
      })}
    </div>
  );
}
