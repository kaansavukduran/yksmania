import { useState } from "react";
import {
  gateReading,
  tracks,
  waveNumber as n,
  waterGatesTitle,
  signalGatesTitle,
} from "./waveGates";
import type { SettingIndex, WaveTrack } from "./waveGates";
import "./waveGates.css";

const trackLabels = {
  water: "Su dalgası",
  sound: "Ses",
  p: "P dalgası",
  s: "S dalgası",
};
const indexes = [0, 1] as const;

function duration(track: WaveTrack, t: number) {
  return track === "sound" ? n(t * 1000) + " ms" : n(t) + " s";
}

export function GateObservation({
  track,
  medium,
  frequency,
  percent,
}: {
  track: WaveTrack;
  medium: SettingIndex;
  frequency: SettingIndex;
  percent: number;
}) {
  const settings = tracks[track];
  const reading = gateReading(track, medium, frequency, percent);
  const x = (at: number) => 37 + (276 * at) / settings.distance;
  const status = reading
    ? `İşaretli ${settings.mark} A’dan ${n(reading.position)} ${settings.unit} uzakta. Geçen süre ${duration(track, reading.elapsed)}.`
    : "Sıvı katmanda doğrudan S dalgası yayılmadığı için B’de kayıt yok.";
  return (
    <div className="gate-record">
      <svg
        viewBox="0 0 350 144"
        role="img"
        aria-label={settings.media[medium] + ". " + status}
      >
        <rect width="350" height="144" rx="10" fill="#f2f2e6" />
        <text x="26" y="25" fill="#203e42" fontWeight="700" fontSize="16">
          A
        </text>
        <text x="304" y="25" fill="#203e42" fontWeight="700" fontSize="16">
          B
        </text>
        <rect
          x="20"
          y="38"
          width="310"
          height="62"
          rx="6"
          fill={track === "water" ? "#cfebe5" : "#e4e7d8"}
        />
        {[37, 313].map((at) => (
          <g key={at} stroke="#365053" strokeWidth="2" fill="none">
            <path d={`M${at} 41v61`} strokeDasharray="3 4" />
            <path d={`M${at - 5} 35h10l-5 5z`} fill="#365053" />
          </g>
        ))}
        {reading?.fronts.map(({ i, at }) => {
          const color = i === 0 ? "#9c3d27" : "#296967";
          return (
            <g
              key={i}
              transform={`translate(${x(at)} 0)`}
              fill="none"
              stroke={color}
              strokeWidth={i === 0 ? 3.3 : 1.8}
            >
              {track === "water" ? (
                <path d="M0 48 Q4 57 0 65 T0 82 Q4 88 0 93" />
              ) : track === "s" ? (
                <path d="M0 88V52m-5 6 5-7 5 7" />
              ) : (
                <g>
                  <path d="M0 49v42" />
                  <path d="M-3 54v32 M3 54v32" strokeWidth="1.1" />
                </g>
              )}
              {i === 0 && <path d="m-5 96 5-6 5 6z" fill={color} />}
            </g>
          );
        })}
        {!reading && (
          <path
            d="M37 70H313"
            stroke="#73827a"
            strokeWidth="1.5"
            strokeDasharray="2 7"
          />
        )}
        <path
          d="M37 106v8h276v-8"
          stroke="#365053"
          strokeWidth="1.5"
          fill="none"
        />
        <text
          x="175"
          y="135"
          textAnchor="middle"
          fill="#203e42"
          fontWeight="700"
          fontSize="15"
        >
          {n(settings.distance)} {settings.unit}
        </text>
      </svg>
      <p className="gate-status">{status}</p>
      {reading && (
        <p>
          Hız ≈{" "}
          <strong>
            {n(reading.speed)} {settings.unit}/s
          </strong>{" "}
          · Dalga boyu ≈{" "}
          <strong>
            {n(reading.wavelength)} {settings.unit}
          </strong>{" "}
          · A’dan B’ye geçiş ≈{" "}
          <strong>{duration(track, reading.transit)}</strong>
        </p>
      )}
    </div>
  );
}

const questions = {
  water: {
    prompt:
      "Aynı leğende üreteç saniyede iki kat fazla tepe çıkarırsa komşu tepeler nasıl görünür?",
    options: ["Aralık yarıya iner", "Aralık iki katına çıkar"],
    correct: 0,
    reason:
      "Hız aynı kalır. Bir sonraki tepe yarı sürede çıktığı için öndeki tepe yarı mesafe kadar uzaklaşır.",
  },
  sound: {
    prompt:
      "20 °C’de kaynağı 220 Hz’den 440 Hz’e alırsan işaretli sıkışmanın A’dan B’ye süresi nasıl değişir?",
    options: ["Yarıya iner", "Aynı kalır"],
    correct: 1,
    reason:
      "Aynı havada yol ve hız sabit kalır. Sıkışmaların arası yarıya iner.",
  },
  p: {
    prompt:
      "Bu iki ortam arasında P dalgası aynı frekansla hangisinde daha uzun dalga boyuna sahip?",
    options: ["Katı kayada", "Sıvı katmanda"],
    correct: 0,
    reason:
      "Modelde kayadaki P dalgası daha hızlıdır. Bir titreşim süresi boyunca daha fazla yol alır.",
  },
  s: {
    prompt:
      "İki algılayıcı arasının tamamı ideal sıvıysa doğrudan S sinyali B’ye ne zaman ulaşır?",
    options: ["P’den sonra", "B’de kayıt oluşmaz"],
    correct: 1,
    reason:
      "İdeal sıvı kayma gerilimini taşıyamaz. Doğrudan S dalgası için geçiş süresi tanımlanmaz.",
  },
} as const;

function GateChallenge({ track }: { track: WaveTrack }) {
  const [pick, choose] = useState<number>();
  const q = questions[track];
  return (
    <fieldset>
      <legend>Yeni durumda ne beklersin?</legend>
      <p>{q.prompt}</p>
      {q.options.map((label, i) => (
        <button
          key={label}
          type="button"
          className="secondary"
          aria-pressed={pick === i}
          onClick={() => choose(i)}
        >
          {label}
        </button>
      ))}
      <p role="status">
        {pick !== undefined &&
          (pick === q.correct ? "Doğru. " : "Tekrar karşılaştır. ") + q.reason}
      </p>
    </fieldset>
  );
}

function Workshop({
  water,
  reference,
}: {
  water: boolean;
  reference?: boolean;
}) {
  const [track, select] = useState<WaveTrack>(water ? "water" : "sound");
  const [medium, setMedium] = useState<SettingIndex>(0);
  const [frequency, setFrequency] = useState<SettingIndex>(0);
  const [percent, setPercent] = useState(0);
  const settings = tracks[track];
  const title = water ? waterGatesTitle : signalGatesTitle;
  if (reference)
    return (
      <figure className="wave-gates" data-mode="solved">
        <figcaption>{title} · çözümlü kayıt</figcaption>
        {water ? (
          <>
            <p>
              Kaynak iki deneyde de 0,25 Hz. 1 cm derinlikte 4 m’lik geçiş
              yaklaşık 12,77 s sürer. Aşağıdaki kayıtta derinlik 4 cm’ye
              çıkarıldı.
            </p>
            <GateObservation
              track="water"
              medium={1}
              frequency={0}
              percent={100}
            />
            <p>
              Derinlik dört katına çıkınca bu modelde hız ve dalga boyu iki
              katına çıkar. Algılayıcılar aynı yerde olduğu için geçiş süresi
              yarıya iner.
            </p>
          </>
        ) : (
          <>
            <p>
              20 °C kuru havada 440 Hz’lik sesi iki mikrofonla izle. 3,43 m
              aralığı geçen sıkışma 10 ms sonra ikinci mikrofondadır.
            </p>
            <GateObservation
              track="sound"
              medium={1}
              frequency={1}
              percent={100}
            />
            <p>
              Aynı havada 220 Hz ile de geçiş 10 ms sürer. Dalga boyu yaklaşık
              0,780 m’den 1,559 m’ye çıkar.
            </p>
            <p>
              Şimdi iki sismik algılayıcı arasında yalnız ideal sıvı bulunsun. P
              bu örnek ortamda 12 km’yi 8 saniyede geçer. Doğrudan S için hangi
              iz beklenir?
            </p>
            <GateObservation track="s" medium={1} frequency={0} percent={100} />
            <p>
              İdeal sıvı hacminde S dalgası ilerleyemez. Bu nedenle ona bir
              dalga boyu ya da varış zamanı atayamayız.
            </p>
          </>
        )}
      </figure>
    );
  const noSignal = settings.speeds[medium] === null;
  return (
    <figure className="wave-gates" data-mode="try">
      <figcaption>{title}</figcaption>
      {!water && (
        <fieldset>
          <legend>İncelenen dalga</legend>
          {(["sound", "p", "s"] as const).map((kind) => (
            <button
              key={kind}
              type="button"
              className="secondary"
              aria-pressed={track === kind}
              onClick={() => {
                select(kind);
                setPercent(0);
              }}
            >
              {trackLabels[kind]}
            </button>
          ))}
        </fieldset>
      )}
      <fieldset>
        <legend>Ortam</legend>
        {indexes.map((i) => (
          <button
            key={i}
            type="button"
            className="secondary"
            aria-pressed={medium === i}
            onClick={() => {
              setMedium(i);
              setPercent(0);
            }}
          >
            {settings.media[i]}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Kaynak frekansı</legend>
        {indexes.map((i) => (
          <button
            key={i}
            type="button"
            className="secondary"
            aria-pressed={frequency === i}
            onClick={() => {
              setFrequency(i);
              setPercent(0);
            }}
          >
            {n(settings.frequencies[i])} Hz
          </button>
        ))}
      </fieldset>
      <p>
        Ardışık işaretler komşu {settings.mark} konumlarını gösterir. Altında
        küçük bir üçgen bulunan işareti A’dan B’ye kadar izle.
      </p>
      <GateObservation
        track={track}
        medium={medium}
        frequency={frequency}
        percent={percent}
      />
      <label>
        İşaretli cephenin yol üzerindeki konumu
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          disabled={noSignal}
          value={noSignal ? 0 : percent}
          aria-valuetext={
            noSignal
              ? "Doğrudan S kaydı yok"
              : n((settings.distance * percent) / 100) + " " + settings.unit
          }
          onChange={(e) => setPercent(Number(e.target.value))}
        />
      </label>
      <GateChallenge key={track} track={track} />
    </figure>
  );
}
export function WaterGatesFigure({ reference }: { reference?: boolean }) {
  return <Workshop water reference={reference} />;
}
export function SignalGatesFigure({ reference }: { reference?: boolean }) {
  return <Workshop water={false} reference={reference} />;
}
