import { useState } from "react";
import { InferencePier } from "./InferencePier";
import { inferenceRange, inspectInference, reports, total, verdicts, type Report, type Verdict } from "./inferenceScope";
import "./inferenceScope.css";

function WorkedExample({ report }: { report: Report }) {
  return <div className="inference-example">
    <p><strong>{report.evidence}</strong></p>
    <p>{report.snapshot}</p>
    <InferencePier report={report} count={report.limit} worked />
    <p>Çizimdeki sınır durumunda {report.describe(report.limit)}</p>
    <p>Metne uyan sayılar {inferenceRange(report, report.claims[0]).allowed.join(", ")}.</p>
    <dl>{report.claims.map(claim => <div key={claim.text}>
      <dt>{claim.text}</dt>
      <dd><strong>{verdicts[inferenceRange(report, claim).verdict]}.</strong> {claim.reason}</dd>
    </div>)}</dl>
  </div>;
}

function Investigation({ report }: { report: Report }) {
  const [evidence, setEvidence] = useState("");
  const [claimIndex, setClaimIndex] = useState(0);
  const [count, setCount] = useState(3);
  const [guess, setGuess] = useState<Verdict | null>(null);
  const [checked, setChecked] = useState(false);
  const claim = report.claims[claimIndex];
  const { allowed } = inferenceRange(report, claim);
  const feedback = checked && guess ? inspectInference(report, claim, evidence, guess) : null;
  const lines = report.scene === "boats" ? [report.detail, report.evidence] : [report.evidence, report.detail];

  return <>
    <fieldset><legend>Görevlinin hangi notu sayıyı sınırlar?</legend>
      <div className="inference-options">{lines.map(line =>
        <button type="button" className="secondary" key={line} aria-pressed={line === evidence}
          onClick={() => { setEvidence(line); setChecked(false); }}>{line}</button>
      )}</div>
    </fieldset>
    <fieldset><legend>Bir yargı seç</legend>
      <div className="inference-options">{report.claims.map((option, i) =>
        <button type="button" className="secondary" key={option.text} aria-pressed={claimIndex === i}
          onClick={() => { setClaimIndex(i); setGuess(null); setChecked(false); }}>{option.text}</button>
      )}</div>
    </fieldset>
    <p>{report.snapshot}</p>
    <InferencePier report={report} count={count} />
    <label>{report.countLabel}
      <input type="range" min={0} max={total} step={1} value={count}
        aria-valuetext={report.describe(count)} onChange={event => setCount(event.currentTarget.valueAsNumber)} />
    </label>
    <p className="inference-trial"><strong>Denemen</strong> · {report.describe(count)}</p>
    <fieldset><legend>Seçtiğin yargı metne göre nasıl değerlendirilir?</legend>
      <div className="inference-options">{(Object.keys(verdicts) as Verdict[]).map(key =>
        <button type="button" className="secondary" key={key} aria-pressed={key === guess}
          onClick={() => { setGuess(key); setChecked(false); }}>{verdicts[key]}</button>
      )}</div>
    </fieldset>
    <div className="inference-options">
      <button type="button" className="primary" disabled={!evidence || !guess} onClick={() => setChecked(true)}>Yargıyı kontrol et</button>
      <button type="button" className="secondary" onClick={() => {
        setEvidence(""); setClaimIndex(0); setGuess(null); setChecked(false); setCount(3);
      }}>Baştan dene</button>
    </div>
    <div role="status" aria-atomic="true">
      {feedback && <p><strong>{feedback.correct && guess ? verdicts[guess] : "Yeniden incele"}.</strong> {feedback.note}</p>}
      {feedback?.correct && <p>Metne uyan sayılar {allowed.join(", ")}. {allowed.includes(count)
        ? claim.holds(count) ? "Denemen hem nota hem yargıya uyuyor." : "Denemen nota uyuyor ama yargıyı çürütüyor."
        : "Denemen görevlinin notuna uymuyor. Başka bir sayı dene."}</p>}
    </div>
  </>;
}

export default function InferenceScopeFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  return <figure className="inference-scope">
    <figcaption>İskele görevlisinin notları</figcaption>
    {reference ? reports.map(report => <WorkedExample key={report.scene} report={report} />) : <>
      <fieldset><legend>Bir gözlem seç</legend>
        <div className="inference-options">{reports.map((report, i) =>
          <button type="button" className="secondary" key={report.scene}
            aria-pressed={index === i} onClick={() => setIndex(i)}>{report.title}</button>
        )}</div>
      </fieldset>
      <Investigation key={index} report={reports[index]} />
    </>}
  </figure>;
}
