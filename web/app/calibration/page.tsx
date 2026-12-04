import { getSummary } from "@/lib/data";
import { label, pctPlain, STAT_LABEL } from "@/lib/format";
import { assess, levelNote, overall, MIN_GAMES, type Status } from "@/lib/calibration";

export const revalidate = 300;

const PILL: Record<Status, { text: string; cls: string }> = {
  ok: { text: "Working", cls: "positive" },
  watch: { text: "Watch", cls: "" },
  bad: { text: "Problem", cls: "negative" },
  early: { text: "Too early", cls: "" },
};

export default async function Calibration() {
  const s = await getSummary();
  const cal = s?.calibration ?? {};
  const rows = Object.entries(cal).sort();
  const labelOf = (k: string) => label(STAT_LABEL, k);
  const o = overall(cal, labelOf);
  return (
    <>
      <h1>Is the model working?</h1>
      <p className="sub">
        RotoWire publishes a <strong>floor</strong> (a bad night) and a <strong>ceiling</strong> (a big night) for every
        player stat, set so that about 1 game in 4 lands below the floor and 1 in 4 above the ceiling. Every price in the
        paper trading is built from those. This page checks the promise: after the games are played, did results fall
        below the floor and above the ceiling as often as the model assumes?
      </p>
      {!rows.length ? (
        <div className="empty">No graded days with a feed snapshot yet.</div>
      ) : (
        <>
          <div className={`verdict ${o.status}`}>
            <strong>{o.headline}.</strong> {o.detail}
          </div>

          <h2>Stat by stat</h2>
          <div className="cards">
            {rows.map(([stat, c]) => {
              const a = assess(c);
              const p = PILL[a.status];
              return (
                <div className="card" key={stat}>
                  <div className="cardhead">
                    <strong>{labelOf(stat)}</strong>
                    <span className={`pill ${p.cls}`}>{p.text}</span>
                    <span className="muted">{c.n} player-games</span>
                  </div>
                  <div className="cardtitle">{a.title}</div>
                  <p>{a.summary}</p>
                  <p className="muted">{a.action}</p>
                  {levelNote(c) && <p className="adjusted">{levelNote(c)}</p>}
                </div>
              );
            })}
          </div>

          <h2>The numbers</h2>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Stat</th><th>Player-games</th><th>Below floor</th><th>(model expects)</th>
                  <th>Above ceiling</th><th>(model expects)</th><th>In between</th><th>(model expects)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([stat, c]) => (
                  <tr key={stat}>
                    <td>{labelOf(stat)}</td><td>{c.n}</td>
                    <td>{pctPlain(c.below)}</td><td className="muted">{pctPlain(c.exp_below)}</td>
                    <td>{pctPlain(c.above)}</td><td className="muted">{pctPlain(c.exp_above)}</td>
                    <td>{pctPlain(c.inside)}</td><td className="muted">{pctPlain(c.exp_inside)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>How to read it</h2>
          <div className="note">
            <p><strong>Healthy means close, not identical.</strong> Each “model expects” figure is what the fitted
            distribution says should happen. Realised numbers within a few points of it are fine; the page widens that
            allowance for small samples, and calls a stat “too early” under {MIN_GAMES} player-games.</p>
            <p><strong>Below the floor, too rare</strong> means the model expects more bad nights than really happen.
            It is too pessimistic, which makes UNDERS look like better value than they are.</p>
            <p><strong>Below the floor, too common</strong> means the model is too optimistic, so OVERS look better than
            they are. The same logic applies at the ceiling, mirrored.</p>
            <p><strong>Both too rare</strong> is “too cautious”: harmless but blurry. <strong>Both too common</strong> is
            the dangerous one, a model more sure of itself than it should be.</p>
            <p><strong>Self-correcting.</strong> RotoWire calls the floor a 25th percentile, but graded games showed that
            for points, rebounds and field goals it behaves more like a 10th. The system now measures this for each stat
            from the results it has graded, and prices using the measured level (shown on the card as “Adjusted”). The
            check above is against those adjusted prices.</p>
            <p><strong>What this does not tell you.</strong> It checks the shape of the model's predictions, not whether
            it beats the betting market. The Overview and Paper pages answer that. A stat can look healthy here and still
            lose money, or look off here and still win.</p>
            <p><strong>Caveat.</strong> Only players who actually played are counted, and the sample is a few hundred
            games, so treat any single stat as a hint until it has many more.</p>
          </div>
        </>
      )}
    </>
  );
}
