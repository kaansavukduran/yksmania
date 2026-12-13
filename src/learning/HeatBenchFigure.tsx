import { useEffect, useState } from "react";
import {
  formatHeat,
  iceState,
  lastSecond,
  playbackSecond,
  switchStrip,
} from "./heatBench";
import "./heatBench.css";

const masses = [10, 20] as const;
const px = (t: number) => 52 + 6.3 * t,
  py = (temp: number) => 158 - 1.16 * temp;
export function IceChart({ time }: { time: number }) {
  const trace = (mass: 10 | 20) => {
    const hinge = iceState(mass, 0).untilMelted;
    const times = [0, ...(time > hinge ? [hinge] : []), time];
    return times
      .map((t) => px(t) + "," + py(iceState(mass, t).temperature))
      .join(" ");
  };
  return (
    <svg
      viewBox="0 0 356 216"
      role="img"
      aria-label={
        time +
        ". saniyede 10 g örnek " +
        formatHeat(iceState(10, time).temperature) +
        " °C, 20 g örnek " +
        formatHeat(iceState(20, time).temperature) +
        " °C."
      }
    >
      <rect width="356" height="216" rx="10" fill="#f6f1df" />
      <g fontSize="15" fill="#2d403a" fontWeight="650">
        <text x="11" y="23">
          Sıcaklık (°C)
        </text>
        {[0, 50, 100].map((t) => (
          <g key={t}>
            <line
              x1="50"
              x2="324"
              y1={py(t)}
              y2={py(t)}
              stroke="#a0a893"
              strokeDasharray="3 4"
            />
            <text x="40" y={py(t) + 5} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((t) => (
          <g key={t}>
            <line x1={px(t)} x2={px(t)} y1="158" y2="164" stroke="#36524a" />
            <text x={px(t)} y="183" textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
        <text x="239" y="206">
          Zaman (s)
        </text>
      </g>
      <path d="M52 36V158H325" fill="none" stroke="#375349" strokeWidth="2" />
      <line
        x1={px(time)}
        x2={px(time)}
        y1="37"
        y2="158"
        stroke="#666b59"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <polyline
        data-sample="10"
        points={trace(10)}
        fill="none"
        stroke="#a04720"
        strokeWidth="5"
      />
      <polyline
        data-sample="20"
        points={trace(20)}
        fill="none"
        stroke="#22587a"
        strokeWidth="2.7"
        strokeDasharray="5 4"
      />
      <circle
        cx={px(time)}
        cy={py(iceState(20, time).temperature)}
        r="7"
        fill="none"
        stroke="#22587a"
        strokeWidth="2.5"
      />
      <circle
        cx={px(time)}
        cy={py(iceState(10, time).temperature)}
        r="3.5"
        fill="#a04720"
      />
    </svg>
  );
}
function Challenge({
  prompt,
  choices,
}: {
  prompt: string;
  choices: readonly (readonly [string, string])[];
}) {
  const [answer, choose] = useState("");
  return (
    <fieldset>
      <legend>Yeni durum</legend>
      <p>{prompt}</p>
      {choices.map(([label]) => (
        <button
          key={label}
          type="button"
          className="secondary"
          aria-pressed={answer === label}
          onClick={() => choose(label)}
        >
          {label}
        </button>
      ))}
      <p role="status">{choices.find(([label]) => label === answer)?.[1]}</p>
    </fieldset>
  );
}

export function TwinIceFigure({ reference }: { reference?: boolean }) {
  const [time, setTime] = useState(0),
    [playFrom, play] = useState<number | null>(null);
  const current = reference ? 30 : time;
  useEffect(() => {
    if (playFrom === null) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = playbackSecond(playFrom, now - start);
      setTime(t);
      if (t === lastSecond) {
        play(null);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      if (document.hidden) play(null);
    };
    document.addEventListener("visibilitychange", pause);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playFrom]);
  const jump = (t: number) => {
    play(null);
    setTime(t);
  };
  return (
    <figure
      className="heat-bench"
      data-experiment="ice"
      data-mode={reference ? "solved" : "try"}
    >
      <figcaption>İki ısıtıcı, iki buz kütlesi</figcaption>
      <p>
        Dolu nokta ve düz çizgi 10 gramı, halka ve kesikli çizgi 20 gramı izler.
        İki çizgi üst üste ise termometreler aynı değerdedir.
      </p>
      <IceChart time={current} />
      <details>
        <summary>Deneyin koşulları</summary>
        <p>
          Basınç 1 atm. Her örneğe saniyede 167 J aktarılıyor. Modelde buzun
          erime ısısı 334 J/g, sıvı suyun öz ısısı 4,18 J/(g·°C). Grafikteki
          sıcaklıklar 0,1 °C hassasiyetle okunur.
        </p>
      </details>
      {!reference && (
        <>
          <label>
            Deney zamanı · {time} s
            <input
              type="range"
              min={0}
              max={lastSecond}
              step={1}
              value={time}
              aria-label="Deney zamanı"
              aria-valuetext={time + " saniye"}
              onChange={(e) => jump(e.currentTarget.valueAsNumber)}
            />
          </label>
          <button
            type="button"
            className="secondary"
            disabled={time >= lastSecond}
            onClick={() => jump(Math.min(lastSecond, time + 2))}
          >
            2 saniye ısıt
          </button>
          <button
            type="button"
            className="secondary"
            disabled={time >= lastSecond && playFrom === null}
            onClick={() => play(playFrom === null ? time : null)}
          >
            {playFrom === null ? "Oynat (4×)" : "Duraklat"}
          </button>
          <button type="button" className="secondary" onClick={() => jump(0)}>
            Başa dön
          </button>
        </>
      )}
      <table>
        <caption>{current}. saniyedeki ölçümler</caption>
        <thead>
          <tr>
            <th scope="col">Örnek</th>
            <th scope="col">Buz</th>
            <th scope="col">Su</th>
            <th scope="col">Sıcaklık</th>
          </tr>
        </thead>
        <tbody>
          {masses.map((m) => {
            const view = iceState(m, current);
            return (
              <tr key={m}>
                <th scope="row">{m} g</th>
                <td>{formatHeat(view.remaining)} g</td>
                <td>{formatHeat(view.melted)} g</td>
                <td>{formatHeat(view.temperature)} °C</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="ice-reading">
        {current === 0
          ? "İki kapta da 0 °C’de yalnız buz var."
          : current < 20
            ? "İki kapta da buz ve su var. Termometreler 0 °C gösteriyor."
            : current === 20
              ? "Hafif örnekte son buz eridi. Ağır örnekte buz hâlâ var."
              : current < 40
                ? "Hafif örnekte su ısınıyor. Ağır örnekte erime sürüyor."
                : current === 40
                  ? "Ağır örnekte son buz da eridi. Termometresi henüz 0 °C."
                  : "Artık iki kapta da yalnız sıvı su var. İki termometre de yükseliyor."}
      </p>
      {reference ? (
        <p>
          30. saniyede 10 g örnekte buz kalmamış. 20 g örnekte hâlâ 5 g buz var.
          Eğrinin yatay kaldığı kapta ısıtıcı enerji vermeye devam ediyor.
        </p>
      ) : (
        <Challenge
          prompt="Aynı güçle ısıtılan 0 °C’deki iki saf buzdan hangisinin tamamen erimesi daha uzun sürer?"
          choices={[
            [
              "Daha ağır olanın",
              "Doğru. Eşit zamanda aktarılan enerji aynı. Daha büyük buz kütlesini eritmek daha fazla enerji ister.",
            ],
            [
              "Süreleri eşit",
              "Erime sıcaklığının eşit olması, gerekli enerjinin eşit olması anlamına gelmez.",
            ],
          ]}
        />
      )}
    </figure>
  );
}

export function SwitchDrawing({ hot }: { hot: boolean }) {
  const m = switchStrip(hot);
  return (
    <svg
      viewBox="0 0 348 193"
      role="img"
      aria-label={
        hot
          ? "Üst metal dış yayda, uç aşağıda. Sabit kontakla arada boşluk var."
          : "İki metal düz. Serbest uç üstteki sabit kontağa değiyor."
      }
    >
      <rect width="348" height="193" rx="10" fill="#f6efdf" />
      <g fontSize="16" fontWeight="650" fill="#35413a">
        <text x="16" y="25">
          Bağlı şeritler
        </text>
        <text x="216" y="25">
          Sabit kontak
        </text>
      </g>
      <path d="M202 89V52H319" fill="none" stroke="#595e55" strokeWidth="5" />
      <rect x="190" y="86" width="24" height="8" fill="#4d4c40" rx="1" />
      <polygon
        points={m.top}
        fill="#d89152"
        stroke="#6d4128"
        strokeWidth="1.5"
      />
      <polygon
        points={m.bottom}
        fill="#76a8b5"
        stroke="#31566a"
        strokeWidth="1.5"
      />
      <rect
        x="24"
        y="80"
        width="21"
        height="40"
        rx="2"
        fill="#7b7767"
        stroke="#514d44"
      />
      <rect x="17" y="119" width="35" height="8" fill="#777568" />
      {hot && (
        <line
          x1="202"
          y1="97"
          x2={m.topEnd.x}
          y2={m.topEnd.y - 5}
          stroke="#515b56"
          strokeDasharray="3 3"
        />
      )}
      <text x="20" y="172" fontSize="16" fontWeight="650" fill="#35413a">
        {m.closed ? "Kontak kapalı · akım geçer" : "Kontak açık · akım kesilir"}
      </text>
    </svg>
  );
}
export function ThermalSwitchFigure({ reference }: { reference?: boolean }) {
  const [hot, setHot] = useState(false);
  const shown = reference || hot;
  return (
    <figure
      className="heat-bench"
      data-experiment="switch"
      data-mode={reference ? "solved" : "try"}
    >
      <figcaption>Ütünün termostatına yakından bak</figcaption>
      <p>
        Üst katman daha çok, alt katman daha az genleşir. Çizim, hareketi
        büyütülmüş iki denge durumunu gösterir.
      </p>
      <SwitchDrawing hot={shown} />
      {!reference && (
        <fieldset>
          <legend>Şeridin sıcaklığı</legend>
          {[false, true].map((h) => (
            <button
              type="button"
              key={String(h)}
              className="secondary"
              aria-pressed={hot === h}
              onClick={() => setHot(h)}
            >
              {h ? "Şeridi ısıt" : "Oda sıcaklığına getir"}
            </button>
          ))}
        </fieldset>
      )}
      <p role="status">
        {shown
          ? "Daha çok uzayan üst katman, kıvrımın dış yayı oldu. Uç aşağı indi. Üstteki sabit kontakla bağlantı kesildi."
          : "Şeritler düz. Uç sabit kontağa değiyor. Isıtma devresi kapalı."}
      </p>
      {reference ? (
        <p>
          Şerit soğuyup eski biçimine döndüğünde uç yeniden kontağa değer.
          Ütünün tabanı bu sırada hâlâ sıcak olabilir.
        </p>
      ) : (
        <Challenge
          prompt="Şeritler aynı malzemeden, aynı boyda ve eşit sıcaklıkta olsaydı, aynı şekilde bükülürler miydi?"
          choices={[
            [
              "Evet, ısınan her şerit bükülür",
              "İkisi de uzayabilir. Bükülmenin bu örnekteki nedeni uzama miktarlarının farklı olması.",
            ],
            [
              "Hayır, bu fark ortadan kalkardı",
              "Doğru. Eşit ve düzgün ısıtmada iki katmanın serbest uzamaları eşit olurdu.",
            ],
          ]}
        />
      )}
    </figure>
  );
}
