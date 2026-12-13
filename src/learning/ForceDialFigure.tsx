import { useState } from "react";
import { comparePulls, firstPull, forceDial, turnPull, type Pull } from "./forceDial";
import "./forceDial.css";

const ink = "#1d3349";
const orange = "#ad391a";
const unit = 12;

function Arrow({ pull, held = false }: { pull: Pull; held?: boolean }) {
  if (!pull.strength) return null;
  const length = unit * pull.strength;
  const head = Math.min(14, length * .6);
  const width = Math.min(8, head * .65);
  const color = held ? "#156481" : orange;
  return <g data-arrow={held ? "held" : "current"} transform={"rotate(" + -forceDial(pull).degrees + ")"}>
    <line x2={length - head} stroke={color} strokeWidth={held ? 8 : 5} strokeDasharray={held ? "5 3" : undefined} />
    <polygon points={[length + ",0", (length - head) + "," + width, (length - head) + "," + -width].join(" ")}
      stroke={held ? color : "none"} strokeWidth="2" fill={held ? "#f6f0e2" : color} />
  </g>;
}

function Dial({ pull, held }: { pull: Pull; held?: Pull }) {
  const m = forceDial(pull);
  const previous = held && forceDial(held).reading;
  const ticks = Array.from({ length: 9 }, (_, i) => i);
  return <>
    <svg viewBox="0 0 360 336" role="img" aria-label={m.reading + (previous ? ". Önceki ölçüm " + previous : "")}
      fill={ink} textAnchor="middle" fontWeight="700" fontSize="19">
      <rect width="360" height="336" rx="16" fill="#f6f0e2" />
      <g transform="translate(180 135)">
        <circle r="103" stroke="#495665" strokeWidth="3" fill="#fffdf6" />
        {ticks.slice(1).map(i => <circle key={i} r={unit * i} stroke="#87969e" strokeWidth={i % 2 ? .65 : 1.2} fill="none" />)}
        {[0, 45, 90, 135].map(a => <line key={a} x1="-100" x2="100" stroke="#526378" strokeDasharray="3 3" transform={"rotate(" + a + ")"} />)}
        {held && <Arrow pull={held} held />}
        <Arrow pull={pull} />
        <circle r="4.5" stroke={ink} strokeWidth="2" fill="#ffd073" />
      </g>
      <text x="180" y="22">Kuzey</text>
      <text x="180" y="260">Güney</text>
      <text x="38" y="141">Batı</text>
      <text x="322" y="141">Doğu</text>
      <rect x="29" y="274" width="302" height="55" rx="9" fill="#e1ddcf" />
      {ticks.map(i => <g key={i} transform={"translate(" + (52 + 28 * i) + " 0)"}>
        <line y1="285" y2="298" stroke={ink} strokeWidth="2" />
        <text y="319">{i}</text>
      </g>)}
      <text x="309" y="319">N</text>
      <polygon data-scale="" transform={"translate(" + (52 + 28 * pull.strength) + " 0)"} points="-8,278 8,278 0,294" fill={orange} />
    </svg>
    <div aria-live="polite">
      <p><strong>{m.reading}</strong></p>
      {m.along !== null && <p>{["Doğu", "Kuzeydoğu", "Kuzey", "Kuzeybatı"][pull.step % 4]} yönünü artı seçersen bu eksendeki değer {m.along > 0 ? "+" : "−"}{pull.strength} N olur.</p>}
      {held && <p>Önceki ölçüm · {previous}. {comparePulls(held, pull)}</p>}
    </div>
  </>;
}

export default function ForceDialFigure({ reference }: { reference?: boolean }) {
  const [pull, set] = useState(firstPull);
  const [held, hold] = useState<Pull>();
  const turn = (by: number) => set(turnPull(pull, by));
  return <figure className="force-dial" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Okun kuyruğu ortadaki halkada. Merkezden dışarı doğru her çember 1 N’luk artışı gösterir. Alttaki ölçek yalnız büyüklüğü okur.</figcaption>
    {reference ? <div className="dial-pair">
      {[firstPull, turnPull(firstPull, 4)].map(state => <div key={state.step}><Dial pull={state} /></div>)}
    </div> : <>
      <p>İlk oku sabitle. Büyüklüğü değiştirmeden oku önce kuzeye, sonra batıya çevir. Ölçekteki işareti izle.</p>
      <Dial pull={pull} held={held} />
      <label>Kuvvet büyüklüğü · <strong>{pull.strength} N</strong>
        <input type="range" aria-label="Kuvvet büyüklüğü" min="0" max="8" value={pull.strength}
          aria-valuetext={pull.strength + " newton"} onChange={e => set({ ...pull, strength: e.target.valueAsNumber })} />
      </label>
      <div className="dial-keys">
        <button type="button" className="secondary" disabled={!pull.strength} onClick={() => turn(1)}>45° sola</button>
        <button type="button" className="secondary" disabled={!pull.strength} onClick={() => turn(-1)}>45° sağa</button>
        <button type="button" className="secondary" disabled={!pull.strength} onClick={() => turn(4)}>Ters çevir</button>
        <button type="button" className="secondary" aria-pressed={!!held} disabled={!held && !pull.strength}
          onClick={() => hold(held ? undefined : pull)}>Oku sabitle</button>
        <button type="button" className="secondary" onClick={() => { set(firstPull); hold(undefined); }}>Başa dön</button>
      </div>
      {!pull.strength && <p>Ok çizebilmek için büyüklüğü artır.</p>}
      {held && <p>Mavi kesik ok önceki denemeyi gösterir. İki oku aynı anda uygulanan iki kuvvet gibi toplama.</p>}
    </>}
  </figure>;
}
