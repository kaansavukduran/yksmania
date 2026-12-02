import { snellState } from "./forge014Physics";
import type { GuideSection, WorkedExample } from "./guides/types";
import { ang, rad, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const threeMediaTitle = "İki geçişten üç ortamı sırala";
export const threeMediaExampleTitle = "Daha az kırıcı ortama üç olası yol";
export const incidence = 35;
const middleIndex = 1.2;
const lowIndex = 1;
export const highIndices = [1.45, lowIndex / Math.sin(rad(incidence)), 1.95];
const transitions = [["K", "L"], ["K", "M"], ["L", "M"]] as const;

export function mediaTransition(step: number, variant: number) {
  const indices = { K: middleIndex, L: highIndices[variant], M: lowIndex };
  const [from, to] = transitions[step];
  return snellState(indices[from], indices[to], incidence);
}

const origin = v(0, 0);
const top = v(0, 3.8);
const bottom = v(0, -3.8);
const rayLength = 3.55;
const normalAngle = rad(incidence);
const incoming = v(-rayLength * Math.sin(normalAngle), rayLength * Math.cos(normalAngle));

export const threeMediaFigure: FigureDef = {
  caption: "Aynı gelme açısıyla önce K’den L’ye, sonra K’den M’ye geç. Son adımda L’nin kırıcılığını değiştir.",
  alt: "Yatay çizgi iki ortamın sınırı. Düşey kesikli çizgi normal. Gelen ok sol üstten sınırın ortasına gelir. Kırılan ok alt ortama geçer, sınırdaki ok yatay gider, tam yansıyan ok üst ortama döner.",
  steps: ["K’den L’ye", "K’den M’ye", "L’den M’ye"],
  picks: [
    { label: "Daha düşük L", title: "L yine K’den daha kırıcı", detail: ["Son adımda ışın M’ye geçer."] },
    { label: "Sınırdaki L", title: "Gelme açısı sınır açısına eşit", detail: ["Son adımda ışın yüzey boyunca gider."] },
    { label: "Daha yüksek L", title: "Gelme açısı sınır açısını aşar", detail: ["Son adımda ışın L’ye geri yansır."] },
  ],
  draw: (_, step, pick) => {
    const [from, to] = transitions[step];
    const state = mediaTransition(step, Math.max(0, pick ?? 0));
    const outgoingAngle = rad(state.angle ?? incidence);
    const outgoing = v(rayLength * Math.sin(outgoingAngle), (state.kind === "total" ? 1 : -1) * rayLength * Math.cos(outgoingAngle));
    const els: El[] = [
      seg(v(-4.7, 0), v(4.7, 0), { tone: "muted" }),
      seg(top, bottom, { tone: "muted", dash: true }),
      txt(v(-4.05, 1.75), from, "c", { bold: true }),
      txt(v(-4.05, -1.75), to, "c", { bold: true }),
      vec(incoming, origin, { tone: "b", bold: true }),
      vec(origin, outgoing, { tone: "a", bold: true }),
      ang(origin, top, incoming, undefined, { tone: "b", r: 26 }),
      ang(origin, state.kind === "total" ? top : bottom, outgoing, undefined, { tone: "a", r: 26 }),
    ];
    const observation = [
      "K’den L’ye ışın normale yaklaşır. L, K’den daha kırıcı.",
      "K’den M’ye ışın normalden uzaklaşır. M, K’den daha az kırıcı.",
      "Sıra L > K > M. L’den M’ye geçişte üç durum olabilir.",
    ][step];
    const result = state.kind === "total"
      ? "Tam yansıma. Işın L’ye geri döner."
      : state.kind === "critical"
        ? "Sınır açısı. Işın ara yüzey boyunca gider."
        : "Sınır açısının altında. M’ye geçen ışın normalden uzaklaşır.";
    return { els, readout: step === 2 ? [observation, result] : [observation] };
  },
};

const comparison: GuideSection["table"] = {
  layout: "table",
  headers: ["L’den geliş", "Işının yolu"],
  rows: [
    ["Sınır açısından küçük", "M’ye kırılır ve normalden uzaklaşır."],
    ["Sınır açısına eşit", "Ara yüzey boyunca ilerler."],
    ["Sınır açısından büyük", "L’ye tam yansır."],
  ],
};

const threeMediaExample: WorkedExample = {
  title: threeMediaExampleTitle,
  prompt: "Aynı gelme açısıyla K’den L’ye giden ışın normale yaklaşıyor. K’den M’ye giden ışın normalden uzaklaşıyor. Kırıcılıkları sırala ve L’den M’ye geçişte mümkün olan ışın yollarını açıkla.",
  strategy: "Her ilk gözlem yalnız iki ortamı sıralar. Son geçişte önce çevrenin sırasına, sonra gelme açısının sınır açısına göre konumuna bak.",
  steps: [
    { label: "K ile L’yi karşılaştır", explanation: "L’ye girince normalle yapılan açı küçülüyor. L daha kırıcı.", figureTitle: threeMediaTitle },
    { label: "K ile M’yi karşılaştır", explanation: "M’ye girince açı büyüyor. M daha az kırıcı. İki gözlemin ortak K’si L > K > M sırasını verir." },
    { label: "L’den M’ye üç durumu oku", explanation: "Gelme açısı sınırın altındaysa ışın normalden uzaklaşarak kırılır. Sınırdaysa yüzey boyunca gider. Sınırın üzerindeyse L’ye tam yansır.", figureTitle: threeMediaTitle },
  ],
  answer: "Kırıcılık sırası L > K > M. Normalden uzaklaşma, ara yüzey boyunca ilerleme ve tam yansıma mümkündür.",
  check: "Üç durumun hepsinde L, M’den daha kırıcıdır. Gözlemler bu sırayı belirler. Sınır açısının değeri ikinci bir bilgidir.",
  pitfall: "L’den M’ye geçen ışını normale yaklaştırma. M daha az kırıcı olduğu için kırılan ışın normalden uzaklaşır.",
};

export const threeMediaSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: threeMediaTitle,
  figureTitle: threeMediaTitle,
  paragraphs: [
    "İki geçişin gelme açıları aynı. K–L geçişinde kırılan ışın normale yaklaşır, K–M geçişinde uzaklaşır. Ortak K sayesinde kırıcılık sırası L > K > M elde edilir.",
    "Daha kırıcıdan daha az kırıcıya geçişte, gelme açısı sınır açısıyla karşılaştırılır. Yalnız sıralama biliniyorsa bu ilişkinin üç olasılığı da açıktır.",
  ],
  table: comparison,
  summary: "Normale yaklaşan ışın daha kırıcı ortama girer. Daha az kırıcı ortama geçişte sınır açısı kırılma, ara yüzey ve tam yansımayı ayırır.",
  appendSection: true,
  examples: [threeMediaExample],
};
