import { useState } from "react";
import { cardRows, checkCards, ruleKeys, rules, signalQuestion, type Card } from "./cardRules";
import type { Connective } from "./forge014Math";
import "./cardRules.css";

function PrintCard({ card }: { card: Card }) {
  return <svg viewBox="0 0 78 49" aria-hidden="true">
    <rect x="4" y="5" width="72" height="43" rx="7" fill="#794934" />
    <rect x="2" y="1" width="72" height="43" rx="7" fill="#fff2cc" stroke="#493248" strokeWidth="2" />
    {card.p && <path d="M21 7L25 17L36 18L28 25L30 36L21 30L12 36L14 25L6 18L17 17Z"
      fill="#ffac38" stroke="#873816" strokeWidth="2" strokeLinejoin="round" />}
    {card.q && [14, 23, 32].map(y => <line key={y} x1="44" x2="65" y1={y} y2={y} stroke="#067071" strokeWidth="5" strokeLinecap="round" />)}
  </svg>;
}

type Comparison = { first: Connective; second: Connective };
type Action = { picked: string[] | null; toggle: (id: string) => void };

function Cards({ first, second, rows, action, reveal }: Comparison & { rows: Card[]; action?: Action; reveal: boolean }) {
  const left = rules[first], right = rules[second];
  return <table>
    <caption>p {left.symbol} q ile p {right.symbol} q karşılaştırması</caption>
    <thead><tr>
      <th scope="col">Kart</th><th scope="col">p</th><th scope="col">q</th>
      <th scope="col" aria-label={"İlk kural, " + left.name}>{left.symbol}</th>
      <th scope="col" aria-label={"Yeni kural, " + right.name}>{right.symbol}</th>
    </tr></thead>
    <tbody>{rows.map(card => {
      const face = <><PrintCard card={card} />{card.id}</>;
      return <tr key={card.id} data-changed={reveal ? card.changed : undefined}>
        <th scope="row">{action ? <button type="button" className="secondary" aria-label={card.id + " kartı, " + card.face}
          aria-pressed={action.picked?.includes(card.id) ?? false} onClick={() => action.toggle(card.id)}>{face}</button> : face}</th>
        <td>{Number(card.p)}</td><td>{Number(card.q)}</td>
        <td>{card.before}</td><td>{reveal ? card.after : "?"}</td>
      </tr>;
    })}</tbody>
  </table>;
}

function WorkedCards() {
  return <figure className="card-rules" data-mode="sheet">
    <figcaption>Bağlaç değişince aynı kartı iki sütunda izle</figcaption>
    <p>p yıldız, q çizgi olduğunu gösteriyor. 1, kartın seçildiği anlamına gelir. Altı çizili sonuçlar değişti.</p>
    <div className="card-pairs">
      <div>
        <Cards first="or" second="xor" rows={cardRows("or", "xor")} reveal />
        <p><strong>A · 1 → 0.</strong> İki desen de var. “Veya” en az birini, “ya da” tam birini ister.</p>
      </div>
      <div>
        <Cards first="implies" second="iff" rows={cardRows("implies", "iff")} reveal />
        <p><strong>C · 1 → 0.</strong> Yıldız yok, çizgi var. 0 ⇒ 1 doğrudur. 0 ⇔ 1 ise iki değer farklı olduğu için yanlıştır.</p>
      </div>
    </div>
    <p>“Veya” ve “ise” sütunlarında üçer tane 1 var. B kartında 1 ∨ 0 = 1, oysa 1 ⇒ 0 = 0. Bu tek satır denkliği çürütür.</p>
  </figure>;
}

function Transfer() {
  const [answer, choose] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="card-transfer">
    <fieldset>
      <legend>{signalQuestion.prompt}</legend>
      {signalQuestion.options.map(({ text }, i) => <button key={text} type="button" className="secondary" aria-pressed={answer === i}
        onClick={() => { choose(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={answer === undefined || checked} onClick={() => check(true)}>Zil kuralını kontrol et</button>
    <p role="status">{checked && answer !== undefined && <>
      <strong>{answer === signalQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {signalQuestion.options[answer].why}
    </>}</p>
  </div>;
}

export default function CardRulesFigure({ reference = false }: { reference?: boolean }) {
  const [pair, setPair] = useState<Comparison>({ first: "or", second: "xor" });
  const [picked, pick] = useState<string[] | null>(null);
  const [checked, check] = useState(false);
  if (reference) return <WorkedCards />;
  const rows = cardRows(pair.first, pair.second);
  const change = (list: string[] | null) => { pick(list); check(false); };
  const toggle = (id: string) => change(picked?.includes(id) ? picked.filter(v => v !== id) : [...(picked ?? []), id]);
  return <figure className="card-rules" data-mode="lesson">
    <figcaption>Sonucu değişecek kartları işaretle.</figcaption>
    <div className="card-pairs">
      {(["first", "second"] as const).map(key => <fieldset key={key}>
        <legend>{key === "first" ? "İlk kural" : "Yeni kural"}</legend>
        {ruleKeys.map(op => <button key={op} type="button" className="secondary" aria-pressed={pair[key] === op}
          onClick={() => { setPair({ ...pair, [key]: op }); change(null); }}>{rules[op].symbol} {rules[op].name}</button>)}
      </fieldset>)}
    </div>
    <p>p yıldızı, q çizgiyi gösteriyor. İlk kuralın sonucu solda. Yeni sonucu tahmin et.</p>
    <Cards {...pair} rows={rows} action={{ picked, toggle }} reveal={checked} />
    <button type="button" className="secondary" aria-pressed={picked?.length === 0} onClick={() => change([])}>Hiçbiri değişmez</button>{" "}
    <button type="button" disabled={!picked || checked} onClick={() => check(true)}>Kartları kontrol et</button>
    <div aria-live="polite" aria-atomic="true" className="card-verdict">
      {checked && picked && <>
        <p><strong>{checkCards(rows, picked)}</strong></p>
        {rows.filter(c => c.changed).map(c => <p key={c.id}>{c.id} · {c.face} · {c.before} → {c.after}</p>)}
        <p>{rules[pair.first].symbol} {rules[pair.first].accepts}</p>
        <p>{rules[pair.second].symbol} {rules[pair.second].accepts}</p>
      </>}
    </div>
    <Transfer />
  </figure>;
}
