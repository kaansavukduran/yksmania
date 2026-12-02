import { photoelectric024 } from "./forge024Physics";
import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, fmt, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const photoelectricArrivalTitle = "Akım yoksa iki eşiği kontrol et";
export const photoelectricArrivalExampleTitle = "Daha kısa dalga boyu neyi değiştirir?";

const work = 2.4;
const cases = [
  { title: "Foton eşik altında", photon: 2.1, bias: 0 },
  { title: "Kopar ama anoda ulaşamaz", photon: 3.2, bias: -1 },
  { title: "Daha kısa dalga boyuyla ulaşır", photon: 3.6, bias: -1 },
] as const;
const results = cases.map(({ photon, bias }) => photoelectric024(photon, work, 1, 1, bias));
const cathode = -2, anode = 2;

export function electronPathEnd(kinetic: number, bias: number) {
  const progress = bias < 0 ? Math.min(1, kinetic / -bias) : 1;
  return cathode + (anode - cathode) * progress;
}

const signedVolts = (bias: number) => fmt(bias, 1).replace("-", "−");

export const photoelectricArrivalFigure: FigureDef = {
  caption: "Kopma koşulunu ve anoda ulaşma koşulunu sırayla dene. İki elektrot arasındaki alan düzgün kabul edilir.",
  alt: "Soldan katoda bir foton gelir. Katottan çıkan elektron varsa çizimde anoda doğru bir ok var. Ters gerilim elektronu durdurduğunda dönüş oku görünür.",
  steps: cases.map(({ title }) => title),
  draw: (_, step) => {
    const result = results[step];
    const labels = [
      `Foton ${fmt(result.photonEV, 1)} eV. Metalin iş fonksiyonu ${fmt(work, 1)} eV.`,
      `Anot ile katot arasındaki gerilim ${signedVolts(result.biasV)} V.`,
    ];
    const els: El[] = [
      seg(v(cathode, -0.9), v(cathode, 1.1), { tone: "b", bold: true }),
      seg(v(anode, -0.9), v(anode, 1.1), { tone: "c", bold: true }),
      txt(v(cathode, 1.1), "Katot", "n", { bold: true }),
      txt(v(anode, 1.1), "Anot", "n", { bold: true }),
      vec(v(cathode - 2.1, 0.68), v(cathode - 0.08, 0.68), { tone: "warn" }),
      txt(v(cathode - 1.1, 0.65), "Foton", "s", { small: true }),
    ];
    if (result.maxKineticEV === null) {
      return { els, readout: [...labels, "Katottan elektron kopmaz. Akım yok."] };
    }
    const end = electronPathEnd(result.maxKineticEV, result.biasV);
    els.push(ball(v(cathode + 0.16, 0.04), 0.075, "a"));
    els.push(vec(v(cathode + 0.24, 0.04), v(end, 0.04), { tone: "a" }));
    if (!result.canArrive) els.push(vec(v(end, -0.34), v(cathode + 0.24, -0.34), { tone: "muted" }));
    return {
      els,
      readout: [
        ...labels,
        `Elektronun en büyük çıkış enerjisi ${fmt(result.maxKineticEV, 1)} eV.`,
        result.canArrive
          ? `En hızlı elektron anoda ${fmt(result.arrivalEV!, 1)} eV ile ulaşır. Bu modelde akım var.`
          : "Elektron kopar. Ters gerilim anoda ulaşmasını engeller. Akım yok.",
      ],
    };
  },
};

const example: WorkedExample = {
  title: photoelectricArrivalExampleTitle,
  prompt: "İş fonksiyonu 2,4 eV olan bir metalde anot, katottan 1 V daha düşük potansiyelde. Foton enerjisini 3,2 eV’den 3,6 eV’ye çıkarırsak fotoelektronun anoda ulaşması nasıl değişir?",
  strategy: "Önce foton enerjisinden koparma enerjisini çıkar. Sonra ters gerilimin elektrondan aldığı enerjiyi karşılaştır.",
  steps: [
    { label: "İki ışığı eşikle karşılaştır", explanation: "3,2 eV ve 3,6 eV, 2,4 eV’den büyük. Her iki ışık da elektron koparabilir.", figureTitle: photoelectricArrivalTitle },
    { label: "İlk ışıkta varışı kontrol et", explanation: "3,2 − 2,4 = 0,8 eV. Bir elektron 1 V ters gerilime karşı 1 eV kaybeder. Anoda varışta pozitif enerji kalması için 0,8 eV yetersiz.", figureTitle: photoelectricArrivalTitle },
    { label: "Daha kısa dalga boyuna geç", explanation: "3,6 − 2,4 = 1,2 eV. En hızlı elektron 1 eV kaybeder ve 0,2 eV ile anoda ulaşır.", figureTitle: photoelectricArrivalTitle },
  ],
  answer: "İlk durumda elektron kopar ama anoda ulaşmaz. İkinci durumda bu ideal düzende anoda ulaşabilir.",
  check: "Foton enerjisi artmış, metalin iş fonksiyonu ve −1 V ters gerilim aynı kalmıştır.",
  pitfall: "Akım yoksa katottan mutlaka elektron çıkmadığını varsaymak.",
};

export const photoelectricArrivalSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: photoelectricArrivalTitle,
  figureTitle: photoelectricArrivalTitle,
  paragraphs: [
    "Devrede akım olması için önce foton katottan elektron çıkarmalı. Daha sonra çıkan elektronların en az bir bölümü anoda ulaşmalı. Ters gerilim, elektron kopsa bile toplamayı engelleyebilir.",
    "Dalga boyu uzarsa foton başına enerji E = hc/λ azalır. Aynı metal ve aynı ters gerilimle bu değişiklik, elektronun kopmasını veya anoda ulaşmasını kolaylaştırmaz.",
  ],
  table: {
    headers: ["Foton", "Gerilim", "Elektron kopar", "Anoda ulaşır"],
    rows: results.map(({ photonEV, biasV, allowed, canArrive }) =>
      [`${fmt(photonEV, 1)} eV`, `${signedVolts(biasV)} V`, allowed ? "Evet" : "Hayır", canArrive ? "Evet" : "Hayır"]),
    layout: "table",
  },
  summary: "Önce foton enerjisini iş fonksiyonuyla, sonra kalan enerjiyi ters gerilimin aldığı enerjiyle karşılaştır.",
  appendSection: true,
  examples: [example],
};
