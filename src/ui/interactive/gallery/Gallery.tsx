import { useEffect, useState, type ReactNode } from "react";
import { Cloze, DragMatch, DragOrder, FlipCard, MicroQuiz, NumberInput, Predict, Slider, StepPlayer, Timeline } from "../index";
import { examples } from "./examples";
import "./gallery.css";

const THEMES = ["dark", "light", "trans", "contrast", "matrix", "axolotl"] as const;
const SCALES = [100, 150, 200] as const;

function readQuery() {
  const q = new URLSearchParams(location.search);
  const theme = q.get("theme") ?? "dark";
  const scale = Number(q.get("scale") ?? 100);
  return {
    theme: (THEMES as readonly string[]).includes(theme) ? theme : "dark",
    scale: (SCALES as readonly number[]).includes(scale) ? scale : 100,
    motion: q.get("motion") !== "off",
  };
}

/** Bütün etkileşimleri iki gerçekçi YKS örneğiyle gösterir; geri çağrılar alttaki günlükte görünür. */
export function Gallery() {
  const [opts, setOpts] = useState(readQuery);
  const [log, setLog] = useState<string[]>([]);
  const [speed, setSpeed] = useState(12);
  const note = (name: string) => (value: unknown) => setLog((l) => [`${name}: ${JSON.stringify(value)}`, ...l].slice(0, 12));

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = opts.theme;
    html.dataset.motion = opts.motion ? "on" : "off";
    html.style.fontSize = `${(16 * opts.scale) / 100}px`;
    const q = new URLSearchParams({ theme: opts.theme, scale: String(opts.scale), motion: opts.motion ? "on" : "off" });
    history.replaceState(null, "", `?${q}`);
  }, [opts]);

  const e = examples;
  return (
    <main className="ixg" id="main-content">
      <header className="ixg-head">
        <h1>Etkileşim galerisi</h1>
        <p className="muted">Geliştirme sayfası. Bileşenler hiçbir şey kaydetmez; sonuçlar aşağıdaki günlükte görünür.</p>
        <div className="ixg-controls">
          <label>
            Tema
            <select value={opts.theme} onChange={(ev) => setOpts({ ...opts, theme: ev.target.value })}>
              {THEMES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            Arayüz ölçeği
            <select value={opts.scale} onChange={(ev) => setOpts({ ...opts, scale: Number(ev.target.value) })}>
              {SCALES.map((s) => (
                <option key={s} value={s}>
                  %{s}
                </option>
              ))}
            </select>
          </label>
          <label className="ixg-check">
            <input type="checkbox" checked={opts.motion} onChange={(ev) => setOpts({ ...opts, motion: ev.target.checked })} />
            Hareket açık
          </label>
        </div>
      </header>

      <Section title="Predict: tahmin et, karşılaştır">
        <Predict {...e.predictChoice} onResult={note("Predict A")} />
        <Predict {...e.predictNumber} onResult={note("Predict B")} />
      </Section>

      <Section title="MicroQuiz: mikro kontrol">
        <MicroQuiz {...e.quizBond} onResult={note("MicroQuiz A")} />
        <MicroQuiz {...e.quizParagraph} onResult={note("MicroQuiz B")} />
      </Section>

      <Section title="StepPlayer: adım adım çözüm">
        <StepPlayer {...e.stepsVelocity} onResult={note("StepPlayer A")} />
        <StepPlayer {...e.stepsEquation} figures={[undefined, <EquationFigure key="f" />]} onResult={note("StepPlayer B")} />
      </Section>

      <Section title="DragOrder: sırala">
        <DragOrder {...e.orderMitosis} onResult={note("DragOrder A")} />
        <DragOrder {...e.orderDigestion} onResult={note("DragOrder B")} />
      </Section>

      <Section title="DragMatch: eşleştir">
        <DragMatch {...e.matchOrganelles} onResult={note("DragMatch A")} />
        <DragMatch {...e.matchAuthors} onResult={note("DragMatch B")} />
      </Section>

      <Section title="Timeline: zaman şeridi">
        <Timeline {...e.timelineOttoman} onSelect={note("Timeline A")} />
        <Timeline {...e.timelineRepublic} onResult={note("Timeline B")} />
      </Section>

      <Section title="NumberInput: sayısal cevap">
        <NumberInput {...e.numberVelocity} onResult={note("NumberInput A")} />
        <NumberInput {...e.numberMol} onResult={note("NumberInput B")} />
      </Section>

      <Section title="Cloze: boşluk doldur">
        <Cloze {...e.clozeConnector} onResult={note("Cloze A")} />
        <Cloze {...e.clozeGeography} onResult={note("Cloze B")} />
      </Section>

      <Section title="FlipCard: hatırlama kartı">
        <FlipCard {...e.flipNewton} onRate={note("FlipCard A")} />
        <FlipCard {...e.flipLiterature} onRate={note("FlipCard B")} />
      </Section>

      <Section title="Slider: değer okumalı sürgü">
        <div className="ix">
          <Slider label="Hız" min={0} max={30} step={0.5} unit="m/s" value={speed} onChange={setSpeed} />
          <p className="ix-help">5 saniyede alınan yol: {(speed * 5).toLocaleString("tr-TR")} m</p>
        </div>
      </Section>

      <section className="ixg-log" aria-labelledby="ixg-log">
        <h2 id="ixg-log">Geri çağrı günlüğü</h2>
        <ol data-testid="ixg-log">
          {log.map((l, i) => (
            <li key={`${log.length - i}`}>{l}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="ixg-section" aria-label={title}>
      <h2>{title}</h2>
      <div className="ixg-grid">{children}</div>
    </section>
  );
}

function EquationFigure() {
  return (
    <svg viewBox="0 0 240 60" role="img" aria-label="Terazi: iki yanda eşit miktar" className="ixg-figure">
      <line x1="20" y1="40" x2="220" y2="40" stroke="currentColor" strokeWidth="3" />
      <polygon points="120,42 108,58 132,58" fill="currentColor" />
      <text x="60" y="30" textAnchor="middle" fill="currentColor" fontSize="16">
        3x + 5
      </text>
      <text x="180" y="30" textAnchor="middle" fill="currentColor" fontSize="16">
        20
      </text>
    </svg>
  );
}
