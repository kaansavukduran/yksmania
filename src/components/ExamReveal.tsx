import { useLayoutEffect, useRef, useState } from "react";
import { BookOpen, FastForward, Wrench } from "lucide-react";
import type { ExamSession } from "../domain/examModel";
import { netTrend, sectionNets, topLostTopics, type TrendPoint } from "../domain/examAutopsy";
import { animate, duration, easing, motionAllowed } from "../motion/motion";
import "./examReveal.css";

const fmt = (x: number) => x.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

/*
 * Sonucun sıralı gösterimi: bölüm netleri sırayla sayar, ardından net
 * eğilimi ve en çok net kaybettiren konular gelir. Son sayılar baştan DOM'da
 * yazılıdır (ekran okuyucu ve testler için); sayma yalnız görünümdür ve
 * `data-count` ile CSS sözde öğesine çizilir. Hareket kapalıysa hiçbir şey
 * oynamaz; "Gösterimi atla" her şeyi anında bitirir.
 */
export function ExamReveal({
  session,
  exams,
  target,
  busy,
  onLesson,
  onRepair,
}: {
  session: ExamSession;
  exams: readonly ExamSession[];
  target: number;
  busy: boolean;
  onLesson: (lessonId: string) => void;
  onRepair: (questionIds: string[]) => void;
}) {
  const sections = sectionNets(session);
  const trend = netTrend(exams, session);
  const top = topLostTopics(session, 3);
  const root = useRef<HTMLElement>(null);
  const skip = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element || !motionAllowed()) return;
    const values = [...element.querySelectorAll<HTMLElement>("[data-reveal-value]")];
    const cards = [...element.querySelectorAll<HTMLElement>(".exam-reveal-card")];
    const steps = [...element.querySelectorAll<HTMLElement>("[data-reveal-step]")];
    const line = element.querySelector<SVGPathElement>(".exam-trend-line");
    const gap = duration.base,
      count = duration.scene;
    const countEnd = Math.max(0, values.length - 1) * gap + count;
    const animations: (Animation | undefined)[] = [];
    cards.forEach((card, i) =>
      animations.push(
        animate(card, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], {
          duration: duration.base,
          delay: i * gap,
          fill: "backwards",
        }),
      ),
    );
    steps.forEach((step, k) =>
      animations.push(
        animate(step, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], {
          duration: duration.slow,
          delay: countEnd + k * (duration.slow + duration.base),
          easing: easing.settle,
          fill: "backwards",
        }),
      ),
    );
    if (line && typeof line.getTotalLength === "function") {
      const length = line.getTotalLength();
      animations.push(
        animate(line, [{ strokeDasharray: `${length}`, strokeDashoffset: `${length}` }, { strokeDasharray: `${length}`, strokeDashoffset: "0" }], {
          duration: duration.scene,
          delay: countEnd + duration.base,
          easing: easing.inOut,
          fill: "backwards",
        }),
      );
    }
    for (const el of values) el.dataset.count = "0";
    const start = performance.now();
    let frame = 0;
    const clear = () => {
      cancelAnimationFrame(frame);
      for (const el of values) delete el.dataset.count;
    };
    const tick = (now: number) => {
      let running = false;
      values.forEach((el, i) => {
        const p = Math.min(1, Math.max(0, (now - start - i * gap) / count));
        if (p >= 1) {
          delete el.dataset.count;
          return;
        }
        running = true;
        const final = Number(el.dataset.final);
        const eased = 1 - Math.pow(1 - p, 3);
        el.dataset.count = fmt(Math.round(final * eased * 4) / 4);
      });
      if (running) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const total = countEnd + steps.length * (duration.slow + duration.base) + duration.scene;
    const timer = setTimeout(() => setPlaying(false), total);
    setPlaying(true);
    skip.current = () => {
      clear();
      clearTimeout(timer);
      for (const animation of animations) animation?.finish();
      setPlaying(false);
    };
    return () => {
      clear();
      clearTimeout(timer);
      for (const animation of animations) animation?.cancel();
    };
  }, [session.id]);

  return (
    <section ref={root} className="panel exam-reveal" aria-labelledby="exam-reveal-title" data-playing={playing || undefined}>
      <div className="exam-reveal-head">
        <h2 id="exam-reveal-title">Bölüm netlerin</h2>
        {playing && (
          <button type="button" className="secondary exam-reveal-skip" onClick={() => skip.current()}>
            <FastForward size={16} aria-hidden="true" />
            Gösterimi atla
          </button>
        )}
      </div>
      <ol className="exam-reveal-sections">
        {sections.map((row) => (
          <li className="exam-reveal-card" key={row.id}>
            <span className="exam-reveal-label">{row.label}</span>
            <strong className="exam-reveal-value" data-reveal-value data-final={row.net}>
              {fmt(row.net)}
            </strong>
            <span className="exam-reveal-unit">net</span>
            <small>
              {row.correct} doğru · {row.wrong} yanlış · {row.blank} boş
            </small>
          </li>
        ))}
      </ol>
      <div data-reveal-step>
        <NetTrend points={trend} target={target} />
      </div>
      <div className="exam-reveal-top" data-reveal-step>
        <h3>En çok net kaybettiren konular</h3>
        {top.length === 0 ? (
          <p className="small muted">Bu denemede yanlış ya da boş yok; kaybedilen net yok.</p>
        ) : (
          <ol>
            {top.map((row) => (
              <li key={row.key}>
                <div>
                  <strong>{row.topic}</strong>
                  <small>
                    {row.subject} · {row.wrong} yanlış · {row.blank} boş · {fmt(row.lost)} net kayıp
                  </small>
                </div>
                <div className="exam-reveal-actions">
                  <button type="button" className="secondary" onClick={() => onLesson(row.lessonId)} aria-label={`Konuyu aç: ${row.topic}`}>
                    <BookOpen size={16} aria-hidden="true" />
                    Konuyu aç
                  </button>
                  <button
                    type="button"
                    className="secondary"
                    disabled={busy}
                    onClick={() => onRepair(row.missedIds)}
                    aria-label={`Onarımı başlat: ${row.topic}, ${row.missedIds.length} soru`}
                  >
                    <Wrench size={16} aria-hidden="true" />
                    Onarımı başlat
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/**
 * Aynı türden denemelerin net eğilimi. Tek seri: lejant yok, başlık adlandırır.
 * Hedef çizgisi bu denemenin neti + seçili pusula hedefidir; puan ya da
 * sıralama tahmini değildir.
 */
export function NetTrend({ points, target }: { points: readonly TrendPoint[]; target: number }) {
  const current = points.find((p) => p.current) ?? points[points.length - 1];
  if (!current) return null;
  const goal = current.net + target;
  const W = 320,
    H = 150,
    left = 36,
    right = 12,
    top = 14,
    bottom = 22;
  const nets = points.map((p) => p.net);
  let min = Math.min(0, ...nets, goal),
    max = Math.max(...nets, goal);
  if (max - min < 1) max = min + 1;
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const x = (i: number) => (points.length === 1 ? (left + W - right) / 2 : left + (i * (W - left - right)) / (points.length - 1));
  const y = (v: number) => top + ((max - v) * (H - top - bottom)) / (max - min);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.net).toFixed(1)}`).join(" ");
  const date = (at: number) => new Date(at).toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
  const summary =
    points.length > 1
      ? `Net eğilimi, son ${points.length} deneme: ${points.map((p) => fmt(p.net)).join(", ")}. Pusula hedefi ${fmt(goal)} net.`
      : `Bu türden ilk deneme: ${fmt(current.net)} net. Pusula hedefi ${fmt(goal)} net.`;
  return (
    <figure className="exam-trend">
      <figcaption>
        <strong>Net eğilimi.</strong> Aynı türden denemelerin; kesikli çizgi pusula hedefi (+{target} net).
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={summary}>
        {[min + pad, max - pad].map((v, i) => (
          <g key={i}>
            <line x1={left} x2={W - right} y1={y(v)} y2={y(v)} className="exam-trend-grid" />
            <text x={left - 6} y={y(v) + 4} textAnchor="end" className="exam-trend-axis">
              {fmt(Math.round(v * 4) / 4)}
            </text>
          </g>
        ))}
        <line x1={left} x2={W - right} y1={y(goal)} y2={y(goal)} className="exam-trend-goal" />
        <text x={W - right} y={y(goal) - 5} textAnchor="end" className="exam-trend-axis">
          Hedef {fmt(goal)}
        </text>
        {points.length > 1 && <path d={path} className="exam-trend-line" />}
        {points.map((p, i) => (
          <g key={p.id}>
            <circle cx={x(i)} cy={y(p.net)} r={p.current ? 5.5 : 4} className={p.current ? "exam-trend-dot is-current" : "exam-trend-dot"}>
              <title>{`${date(p.at)}: ${fmt(p.net)} net${p.current ? " (bu deneme)" : ""}`}</title>
            </circle>
            <text x={x(i)} y={H - 6} textAnchor="middle" className="exam-trend-axis">
              {points.length <= 6 || p.current || i === 0 ? date(p.at) : ""}
            </text>
          </g>
        ))}
        <text x={x(points.indexOf(current))} y={y(current.net) - 10} textAnchor="middle" className="exam-trend-value">
          {fmt(current.net)}
        </text>
      </svg>
      <p className="small muted">
        {points.length > 1
          ? `Netler: ${points.map((p) => fmt(p.net)).join(" → ")}`
          : "Eğilim için aynı türden en az iki deneme gerekir."}
      </p>
    </figure>
  );
}
