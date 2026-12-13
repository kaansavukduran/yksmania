import { useId, useState } from "react";
import { tankAt, wallAt, type Crew, type Valves } from "./valveBench";
import "./valveBench.css";

const area = (n: number) => n.toLocaleString("tr-TR") + " m²";
const hours = (tick: number) => Math.floor(tick / 5) + " sa " + (tick % 5) * 12 + " dk";
const crew = { a: true, b: true };
const valves = { ...crew, c: true };
const initial = { ...valves, b: false };

function Wall({ a, b, tick }: Crew & { tick: number }) {
  const stripe = useId();
  const m = wallAt({ a, b }, tick);
  const left = 8 * m.leftArea, right = 8 * m.rightArea;
  const caption = "A soldan " + area(m.leftArea) + ", B sağdan " + area(m.rightArea) + " boyadı.";
  return <>
    <svg role="img" aria-label={caption} viewBox="0 0 360 184">
      <pattern id={stripe} width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#ffbe74" />
        <path d="M0 10L10 0" stroke="#ad4e21" strokeWidth="2" />
      </pattern>
      <path d="M36 157H324" stroke="currentColor" strokeWidth="3" />
      <rect x="36" y="28" width="288" height="128" fill="#f3eee0" />
      <rect data-area="A" x="36" y="28" width={left} height="128" fill="#34858c" />
      <rect data-area="B" x={324 - right} y="28" width={right} height="128" fill={"url(#" + stripe + ")"} />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={36 + i * 32} x2={36 + i * 32} y1="28" y2="156" stroke="#243b48" />)}
      {[28, 60, 92, 124, 156].map(y => <line key={y} x1="36" x2="324" y1={y} y2={y} stroke="#243b48" />)}
      <g fontWeight="700" fill="currentColor" textAnchor="middle" fontSize="21">
        <text x="16" y="98">A</text>
        <text x="344" y="98">B</text>
      </g>
      {a && <path d={"M" + (36 + left) + " 26l-8 -10h16Z"} fill="currentColor" />}
      {b && <path d={"M" + (324 - right) + " 158l-8 10h16Z"} fill="currentColor" />}
    </svg>
    <div aria-live="polite">
      <p>1 kare = 1 m². {caption} Toplam <strong>{area(m.area)}</strong>.</p>
      <p>{m.left} + {m.right} = {m.rate} m²/sa. {m.end === null ? "Kimse çalışmıyor. Duvar bitmez." :
        <>36 ÷ {m.rate} = {(m.end / 5).toLocaleString("tr-TR")} saat. <strong>Bitiş {hours(m.end)}.</strong>
          {tick > m.end && " İş bittiği için boyanan alan artık artmıyor."}</>}</p>
    </div>
  </>;
}

function Valve({ x, y, on, outlet = false }: { x: number; y: number; on: boolean; outlet?: boolean }) {
  return <g transform={"translate(" + x + " " + y + ")"}>
    <circle r="12" fill={on ? "#a3efe6" : "#ffd2ac"} stroke="#30465d" strokeWidth="2" />
    <line x1="-8" x2="8" stroke="#243849" strokeWidth="5" strokeLinecap="round" transform={on === outlet ? undefined : "rotate(90)"} />
  </g>;
}

function Tank({ a, b, c, tick }: Valves & { tick: number }) {
  const m = tankAt({ a, b, c }, tick);
  const out = m.volume > 0 ? m.drain : Math.min(m.drain, m.left + m.right);
  const top = 190 - m.volume;
  return <>
    <svg role="img" viewBox="0 0 360 224" aria-label={"120 L kapasiteli depoda " + m.volume + " L su var. Şu an dakikada " + (m.left + m.right) + " L giriyor, çıkıştan " + out + " L akıyor."}>
      <rect x="74" y="70" width="204" height="120" fill="#e8edf4" />
      <rect data-water="" x="74" y={top} width="204" height={m.volume} fill="#5cbde4" />
      {[0, 30, 60, 90, 120].map(n => <g key={n}>
        <line x1="68" y1={190 - n} x2="89" y2={190 - n} stroke="currentColor" strokeWidth="2" />
        {n % 60 === 0 && <text x="62" y={196 - n} textAnchor="end" fontSize="19" fill="currentColor">{n} L</text>}
      </g>)}
      <path d="M74 67V190H278V67" stroke="#6e8599" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <line x1="76" x2="276" y1="130" y2="130" stroke="#214363" strokeDasharray="6 5" strokeWidth="2" />
      {m.volume > 0 && m.volume !== 60 && <line x1="76" x2="276" y1={top} y2={top} stroke="#1a658c" strokeWidth="3" />}
      {[m.left, m.right].map((rate, i) => <g key={i} transform={"translate(" + (i ? 227 : 126) + " 0)"}>
        <text x="-26" y="43" textAnchor="end" fill="currentColor" fontSize="20">{i ? "B" : "A"}</text>
        <line y1="5" y2="60" stroke="#8295ab" strokeWidth="16" />
        {rate > 0 && <line y1="49" y2={top} stroke="#2385b4" strokeWidth={rate * 1.6} />}
        <Valve x={0} y={36} on={rate > 0} />
      </g>)}
      <text x="307" y="153" textAnchor="middle" fill="currentColor" fontSize="20">C</text>
      <path d="M270 190H337V206" stroke="#8295ab" strokeWidth="16" fill="none" strokeLinejoin="round" />
      {out > 0 && <path d="M270 190H337V221" stroke="#2385b4" strokeWidth={out * 1.6} fill="none" strokeLinejoin="round" />}
      <Valve x={307} y={190} on={c} outlet />
      {m.volume === 120 && m.net > 0 && <path d="M267 69Q289 56 289 102" stroke="#2385b4" strokeWidth={m.net} fill="none" />}
    </svg>
    <div aria-live="polite">
      <p>Başlangıçtaki hız {m.left} + {m.right} − {m.drain} = <strong>{m.net} L/dk</strong>.</p>
      <p>{m.fillTime !== null ? <>Kalan 60 L için 60 ÷ {m.net} = <strong>{m.fillTime} dk</strong> gerekir.</> :
        m.emptyTime !== null ? <>Depo dolmaz. 60 ÷ {Math.abs(m.net)} = <strong>{m.emptyTime} dk</strong> sonra boşalır.</> :
        (c ? "Giren su kadar su çıkıyor. Seviye sabit kalır, depo dolmaz." : "Tüm vanalar kapalı. Su hareket etmez, depo dolmaz.")}</p>
      <p>{tick}. dakikada <strong>{m.volume} L</strong> su var. Başlangıçtaki 60 L’ye {(m.left + m.right) * tick} L eklendi. Çıkıştan {m.removed} L aktı.
        {m.overflow > 0 && " Ayrıca " + m.overflow + " L taştı."}
        {m.volume === 0 && " Depo boşken çıkış yalnız gelen suyu alır."}</p>
    </div>
  </>;
}

const names = { a: "A · 6 L/dk giriş", b: "B · 4 L/dk giriş", c: "C · 6 L/dk çıkış" };
const painters = { a: "A · 3 m²/sa", b: "B · 2 m²/sa" };
type Props = { reference?: boolean };

function Bench({ tank, reference }: Props & { tank: boolean }) {
  const start = tank ? 10 : 5;
  const [open, setOpen] = useState(initial);
  const [tick, setTick] = useState(start);
  const flow = tankAt(open, tank ? tick : 0);
  const end = tank ? (flow.fillTime ?? flow.emptyTime) : wallAt(open, tick).end;
  return <figure className="valve-bench" data-mode={reference ? "paper" : "explore"}>
    <figcaption>{tank ? "B girişini açarsan aynı sürede su seviyesi nasıl değişir?" : "Aynı sürede duvarın ne kadarı boyanır?"}</figcaption>
    {reference ? (
      tank ? <>
        <p>A, B ve C açık · 15 dakika</p>
        <Tank {...valves} tick={15} />
        <p>B kapalı · 15 dakika</p>
        <Tank {...valves} b={false} tick={15} />
      </> : <>
        <p>A ve B birlikte · 1 saat</p>
        <Wall {...crew} tick={5} />
        <p>A ve B birlikte · 7 saat 12 dakika</p>
        <Wall {...crew} tick={36} />
      </>
    ) : <>
      <p>{tank ? "Kesik çizgi başlangıç seviyesi. Kolu boruya paralel vana açıktır." : "Boyacıları tek tek ve birlikte dene. A’nın boyası düz, B’ninki çizgili."} Her seçim süreyi korur ve denemeyi en baştan hesaplar.</p>
      <div className="bench-keys">
        {Object.entries(tank ? names : painters).map(([id, name]) => {
          const key = id as keyof Valves;
          return <button key={key} type="button" className="secondary" aria-pressed={open[key]}
            onClick={() => setOpen({ ...open, [key]: !open[key] })}>
            {name}
            <span aria-hidden="true">{tank ? open[key] ? "Açık" : "Kapalı" : open[key] ? "Çalışıyor" : "Dinleniyor"}</span>
          </button>;
        })}
      </div>
      <label>Geçen süre · <strong>{tank ? tick + " dk" : hours(tick)}</strong>
        <input type="range" min="0" max={tank ? 36 : 90} value={tick} onChange={e => setTick(e.target.valueAsNumber)}
          aria-label="Geçen süre" aria-valuetext={tank ? tick + " dakika" : hours(tick)} />
      </label>
      <div className="bench-keys">
        <button type="button" className="secondary" disabled={end === null} onClick={() => end !== null && setTick(end)}>
          {tank ? flow.emptyTime ? "Boşalma anı" : flow.fillTime ? "Dolma anı" : "Seviye sabit" : "İşin bitişi"}
        </button>
        <button type="button" className="secondary" onClick={() => { setTick(start); setOpen(initial); }}>Başa dön</button>
      </div>
      {tank ? <Tank {...open} tick={tick} /> : <Wall {...open} tick={tick} />}
    </>}
  </figure>;
}

export const WallRatesFigure = (props: Props) => <Bench {...props} tank={false} />;
export const TankRatesFigure = (props: Props) => <Bench {...props} tank />;
