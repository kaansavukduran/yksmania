import { useRef, useState, type ReactNode } from "react";
import { SourceQuestionFigure } from "../../learning/SourceQuestionFigure";
import { vennDiagram } from "../../learning/areaSetFigures";
import { useApp } from "../../store";
import { academyRecordKey } from "../../learning/academyJourney";
import type { Episode } from "./course";
import "../../learning/visualTransfer.css";

const expression = [
  ["15 − 12 ÷ 3 × ", "(6 − 4)", ""],
  ["15 − 12 ÷ 3 × ", "2", ""],
  ["15 − ", "4", " × 2"],
  ["15 − ", "8", ""],
  ["", "7", ""],
];
function Equation({ index }: { index: number }) {
  const [before, focus, after] = expression[index];
  return (
    <div className="story-equation">
      {before}
      <span>{focus}</span>
      {after}
    </div>
  );
}

function Roof({ stage }: { stage: number }) {
  return (
    <svg
      className="story-graphic"
      viewBox="0 0 280 150"
      role="img"
      aria-label="ABC ve ABD üçgenlerinin tabanı 8 cm. C ve D aynı paralel üzerinde, tabandan 3 cm uzakta."
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 35H268" strokeDasharray="5 4" />
        <path d="M40 110L85 35L240 110L173 35L40 110" />
        {stage >= 2 && (
          <path
            className="story-focus"
            d={
              stage === 2 ? "M40 110L85 35L240 110Z" : "M40 110L173 35L240 110Z"
            }
            fill="var(--accent)"
            fillOpacity={0.14}
          />
        )}
        <path d="M40 110H240" className={stage === 0 ? "story-focus" : ""} />
        {stage > 0 && (
          <path
            className="story-focus"
            strokeDasharray="3 3"
            d="M85 35V110M173 35V110"
          />
        )}
        {stage > 0 && <path d="M85 101h9v9M173 101h9v9" />}
      </g>
      <text x="85" y="25">
        C
      </text>
      <text x="173" y="25">
        D
      </text>
      <text x="35" y="132">
        A
      </text>
      <text x="140" y="132">
        8 cm
      </text>
      <text x="245" y="132">
        B
      </text>
      <text x="250" y="69">
        3 cm
      </text>
    </svg>
  );
}

function Cargo({ stage }: { stage: number }) {
  if (stage === 0) {
    return (
      <svg
        viewBox="0 0 300 100"
        className="story-graphic"
        role="img"
        aria-label="Birbirinden ayrı üç görev var. Paketleme, taşıma ve üretim. Önce hangisi gerekir?"
      >
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M30 25l20-10 20 10v23L50 58 30 48ZM30 25l20 10 20-10M50 35v23M40 20l20 10v11" />
          <circle cx="140" cy="36" r="15" />
          <path d="M161 36h18l-7-7m7 7-7 7" />
          <path d="M226 46Q238 19 249 36T273 22" />
          {[
            [226, 46],
            [235, 33],
            [245, 32],
            [255, 42],
            [265, 39],
            [273, 22],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill="var(--accent)" />
          ))}
        </g>
        <text x="50" y="86">
          Paketleme
        </text>
        <text x="150" y="86">
          Taşıma
        </text>
        <text x="250" y="86">
          Üretim
        </text>
      </svg>
    );
  }
  const names = ["Granüllü ER", "Golgi", "Salgı keseciği"];
  const captions = [
    "Ribozomlar ER’nin dış yüzeyinde.",
    "Golgi yassı keselerden oluşur.",
    "Salgı keseciği hücre zarına taşınır.",
  ];
  return (
    <svg
      viewBox="0 0 320 144"
      className="story-graphic"
      role="img"
      aria-label={captions.slice(0, stage).join(" ")}
    >
      <g fill="none" strokeWidth="2.5" stroke="currentColor">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 20})`}>
            <path
              className={stage === 1 ? "story-focus" : ""}
              d="M12 38q21 -11 40 0t38 0v10q-18 11 -38 0t-40 0Z"
            />
            {[19, 32, 45, 59, 74, 85].map((x, j) => (
              <circle
                key={x}
                r="2.5"
                fill="currentColor"
                stroke="none"
                cx={x}
                cy={[31, 28, 31, 38, 40, 36][j]}
              />
            ))}
            <path
              className={stage === 2 ? "story-focus" : ""}
              d="M122 27Q158 51 192 27Q204 24 197 37Q159 62 117 37Q110 24 122 27Z"
            />
          </g>
        ))}
        <circle
          className={stage === 3 ? "story-focus" : ""}
          cx="265"
          cy="59"
          r="28"
        />
        {[253, 267, 277].map((x, i) => (
          <circle key={x} r="4" fill="var(--accent)" cx={x} cy={50 + i * 9} />
        ))}
        {stage > 1 && <path d="M94 61h16l-6 -6m6 6 -6 6" />}
        {stage > 2 && <path d="M209 61h19l-6 -6m6 6 -6 6" />}
      </g>
      {names.map((name, i) => (
        <text key={name} x={[51, 158, 263][i]} y="120">
          {i < stage ? name : "?"}
        </text>
      ))}
    </svg>
  );
}

type Guide = {
  hint: string;
  steps: string[];
  draw: (stage: number) => ReactNode;
  retry: { prompt: string; answers: string[]; correct: number; reason: string };
};
const guides: Record<string, Guide> = {
  "parantez-isyani": {
    hint: "Altı çizili grup önce tek bir sayıya dönüşmeli. Hangi işlem parantezin içinde?",
    steps: [
      "6 − 4 = 2. Diğer sayıları ve işaretleri yerinde bırak.",
      "Bölme ve çarpma eş öncelikli. Soldan başla. 12 ÷ 3 = 4.",
      "Çıkarmadan önce çarp. 4 × 2 = 8.",
      "15’ten 8 çıkarınca 7 kalır. 13 bulduysan 3 × 2’yi ayrı bir parantez gibi ele almış olabilirsin.",
    ],
    draw: (stage) => <Equation index={stage} />,
    retry: {
      prompt: "15 − 18 ÷ 3 × (6 − 4) kaçtır?",
      answers: ["3", "12", "9"],
      correct: 0,
      reason:
        "Önce 6 − 4 = 2. Soldan 18 ÷ 3 = 6, ardından 6 × 2 = 12. Sonuç 15 − 12 = 3.",
    },
  },
  "calisan-kulupler": {
    hint: "Ortadaki dört kişi iki kulübe gidiyor. Bir kişi listede kaç kez yer almalı?",
    steps: [
      "İlk kulüpteki beş kişi ile ortak dört kişiyi birlikte say. 5 + 4 = 9.",
      "Diğer kulübün yalnız sağ bölgesini ekle. 9 + 8 = 17 farklı kişi.",
      "Kulüp toplamları 9 ve 12. Ortak dört üyeyi bir kez çıkarınca yine 9 + 12 − 4 = 17.",
    ],
    draw: (stage) => (
      <SourceQuestionFigure
        figure={vennDiagram(
          9,
          12,
          4,
          "İki kulüp",
          [
            "A robot, B harita kulübü.",
            "Sol bölge ve kesişim birlikte 9 kişi.",
            "Üç bölgeyi birer kez say.",
            "A’da 9, B’de 12 kişi var.",
          ][stage],
          stage < 3,
        )}
      />
    ),
    retry: {
      prompt:
        "Yalnız A’da 6, yalnız B’de 7, ikisinde birden 3 üye var. Kaç farklı üye var?",
      answers: ["13", "16", "19"],
      correct: 1,
      reason: "Üç ayrı bölgeyi birer kez say. 6 + 3 + 7 = 16.",
    },
  },
  "bastan-kaymayan-alan": {
    hint: "İki çatının da dayandığı AB kenarını bul. C ve D hangi çizgi üzerinde?",
    steps: [
      "İki tepe de AB’ye paralel çizgi üzerinde. Her iki dik yükseklik 3 cm.",
      "ABC’nin alanı 8 × 3 ÷ 2 = 12 cm². 24 cm² aynı taban ve yükseklikteki paralelkenarın alanı.",
      "D noktası yana kaymış olsa da dik uzaklık aynı. ABD’nin alanı da 12 cm².",
    ],
    draw: (stage) => <Roof stage={stage} />,
    retry: {
      prompt:
        "Aynı tabanda yalnız D’nin yüksekliği 4 cm olursa ABD’nin alanı kaç cm² olur?",
      answers: ["12", "32", "16"],
      correct: 2,
      reason: "Sadece yeni yüksekliği kullan. 8 × 4 ÷ 2 = 16 cm².",
    },
  },
  "golginin-kayip-kargo-sirasi": {
    hint: "Önce proteini üreten yapıyı ara. Paketleme ve gönderme daha sonra gelir.",
    steps: [
      "Granüllü endoplazmik retikuluma (ER) bağlı ribozom, salgılanacak proteini üretir. Protein ER’ye geçer.",
      "Taşıma keseciği proteini ER’den Golgi’ye götürür. Golgi proteini işler ve gideceği yere göre ayırır.",
      "Salgı keseciği Golgi’den ayrılır, hücre zarıyla kaynaşır ve içeriğini dışarı bırakır.",
    ],
    draw: (stage) => <Cargo stage={stage} />,
    retry: {
      prompt: "ER’den gelen kargoyu sınıflandırıp yönlendiren yapı hangisi?",
      answers: ["Ribozom", "Golgi", "Hücre duvarı"],
      correct: 1,
      reason: "Golgi kargoyu işler ve yönlendirir. Ribozom protein sentezler.",
    },
  },
};

export function StoryHelp({
  episode,
  busy,
}: {
  episode: Episode;
  busy: boolean;
}) {
  const guide = guides[episode.id];
  const { commit, state } = useApp();
  const key = academyRecordKey(episode.id);
  const [step, setStep] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const [error, setError] = useState(false);
  const [writing, setWriting] = useState(false);
  const lock = useRef(false);
  const [choice, setChoice] = useState<number>();
  const [practice, setPractice] = useState(false);
  if (!guide) return null;
  const { hint, steps, draw, retry } = guide;
  const showSteps = step !== null && step > 0;
  const last = step === steps.length || all;
  const record = state.explorations[key];
  async function open(n: number) {
    if (busy || lock.current) return;
    lock.current = true;
    setWriting(true);
    setError(false);
    try {
      if (!(n === 0 ? record?.assisted : record?.revealed)) {
        await commit((current) => ({
          ...current,
          explorations: {
            ...current.explorations,
            [key]: {
              ...current.explorations[key],
              assisted: true,
              ...(n > 0 ? { revealed: true } : {}),
            },
          },
        }));
      }
      setStep(n);
      setAll(false);
    } catch {
      setError(true);
    } finally {
      lock.current = false;
      setWriting(false);
    }
  }
  const disabled = busy || writing;
  return (
    <section className="story-help" aria-label="Görev yardımı">
      <div className="story-controls">
        <button
          type="button"
          className="text-button"
          aria-expanded={step === 0}
          disabled={disabled}
          onClick={() => (step === 0 ? setStep(null) : void open(0))}
        >
          İpucu al
        </button>
        <button
          type="button"
          className="text-button"
          aria-expanded={showSteps}
          disabled={disabled}
          onClick={() => (showSteps ? setStep(null) : void open(1))}
        >
          Adım adım çözüm
        </button>
      </div>
      {error && (
        <p role="alert">Yardım kaydedilemedi. Seçimin duruyor. Yeniden dene.</p>
      )}
      <div aria-live="polite" aria-atomic="true">
        {step === 0 && (
          <div className="story-step">
            {draw(0)}
            <p>{hint}</p>
          </div>
        )}
        {showSteps &&
          steps.map((text, i) =>
            all || step === i + 1 ? (
              <div key={i} className="story-step">
                <span className="story-counter">
                  Adım {i + 1} / {steps.length}
                </span>
                {draw(i + 1)}
                <p>{text}</p>
              </div>
            ) : null,
          )}
      </div>
      {showSteps && (
        <div className="story-controls">
          <button
            type="button"
            className="secondary"
            disabled={disabled || step === 1}
            onClick={() => void open(step - 1)}
          >
            Önceki adım
          </button>
          <button
            type="button"
            className="secondary"
            disabled={disabled || last}
            onClick={() => void open(step + 1)}
          >
            Sonraki adım
          </button>
          <button
            type="button"
            className="text-button"
            aria-pressed={all}
            onClick={() => setAll(!all)}
          >
            {all ? "Tek adıma dön" : "Tüm adımları aç"}
          </button>
        </div>
      )}
      {showSteps && last && (
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setStep(null);
            setAll(false);
            setPractice(true);
            setChoice(undefined);
          }}
        >
          Yeni soruyla dene
        </button>
      )}
      {practice && step === null && (
        <fieldset>
          <legend>{retry.prompt}</legend>
          <div className="story-controls">
            {retry.answers.map((item, i) => (
              <button
                key={item}
                type="button"
                className="secondary"
                aria-pressed={choice === i}
                onClick={() => setChoice(i)}
              >
                {item}
              </button>
            ))}
          </div>
          <p role="status">
            {choice === undefined
              ? "Bu alıştırma puansızdır."
              : (choice === retry.correct ? "Doğru. " : "Tekrar düşün. ") +
                retry.reason}
          </p>
        </fieldset>
      )}
    </section>
  );
}
