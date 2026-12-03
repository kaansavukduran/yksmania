import type { WorkedExample } from "./guides/types";
import { fillingBaseArea, modelGravity, waterDensity, waterPressureKPa } from "./mebiHydrostaticFilling";
import { fmt, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";
import { fillingVessel } from "./sectionFigures/mebiHydrostaticFillingFigures";
import { pascalGaugePressures } from "./mebiPascalLayers";
import { pascalSensorDrawing } from "./sectionFigures/mebiPascalLayersFigures";

export const fixedDepthVolumeTitle = "Taban kuvveti aynıyken suyun ağırlığını karşılaştır";
const base = 0.02;
const depth = 0.2;
const shapes = [
  { name: "Dik kenarlı kap", ratio: 1 },
  { name: "Yukarı genişleyen kap", ratio: 2 },
  { name: "Yukarı daralan kap", ratio: 0.5 },
];

export function volumeAndPressureAtFixedDepth(index: number) {
  const { ratio } = shapes[index];
  const volume = base * depth * (1 + ratio) / 2;
  const baseKPa = waterPressureKPa(depth);
  return { volume, baseKPa, force: baseKPa * 1000 * base, weight: waterDensity * modelGravity * volume };
}

export const fixedDepthVolumeFigure: FigureDef = {
  caption: "Aynı su, aynı düşey seviye ve aynı yatay taban. Yalnız kabın biçimi değişiyor.",
  alt: "Adımlar dik kenarlı, yukarı genişleyen ve yukarı daralan kaplar arasında geçiş yapar. Eşit su seviyesinde su miktarı farklıdır. Aşağı ok tabana etki eden su kuvvetini gösterir.",
  steps: shapes.map(({ name }) => name),
  draw: (_, index) => {
    const { ratio } = shapes[index];
    const unitDepth = 1.5;
    const sideChange = (ratio - 1) * fillingBaseArea / unitDepth;
    const { volume, baseKPa, force, weight } = volumeAndPressureAtFixedDepth(index);
    return {
      els: [
        ...fillingVessel(0, sideChange, unitDepth, 0.78),
        seg(v(4, 0), v(4, unitDepth * 1.5), { tone: "muted", dash: true }),
        txt(v(4.18, unitDepth * 0.75), "0,20 m", "e", { small: true }),
        vec(v(0, 0.1), v(0, -0.69), { tone: "a", bold: true }),
        txt(v(0, -0.85), `Taban ${force} N`, "s", { small: true }),
      ],
      readout: [`Taban 0,02 m², su derinliği 0,20 m. Taban su basıncı ${baseKPa} kPa, taban kuvveti ${force} N.`, `Kapta ${fmt(volume * 1000)} L su var. Suyun ağırlığı ${fmt(weight)} N.`],
    };
  },
};

const fixedDepthVolumeExample: WorkedExample = {
  title: "Kap biçimi değişse de taban basıncı aynı mı?",
  scopeNote: "Ek pratik",
  prompt: "Taban alanı 0,02 m² olan üç açık kap tatlı suyla aynı 0,20 m yüksekliğe dolduruluyor. İlkinde 4 L, ikincisinde 6 L, üçüncüsünde 3 L su var. Suyun 1000 kg/m³ ve g = 10 m/s² olduğunu kullanarak taban kuvvetlerini ve su ağırlıklarını karşılaştır.",
  strategy: "Durgun sıvının tabanda yaptığı kuvvet yüksekliğe ve taban alanına, toplam su ağırlığı hacme bağlıdır.",
  steps: [
    { label: "Taban basıncı", expression: "1000 × 10 × 0,20 = 2000 Pa", explanation: "Sıvı, düşey derinlik ve taban aynı. Hesap yalnız suyun katkısını içeriyor." },
    { label: "Tabana gelen kuvvet", expression: "2000 × 0,02 = 40 N", explanation: "Üç kabın tabanında da 40 N. Kap biçimini değiştirince taban kuvveti değişmez.", figureTitle: fixedDepthVolumeTitle },
    { label: "Suyu ayrı tart", expression: "4 × 10 = 40 N, 6 × 10 = 60 N, 3 × 10 = 30 N", explanation: "Bir litre tatlı su 1 kg’dır. Eğik duvarın sıvıya uyguladığı kuvvetin düşey bileşeni, taban kuvvetiyle su ağırlığının farklı olabilmesini sağlar." },
  ],
  answer: "Üç taban kuvveti 40 N. Su ağırlıkları sırasıyla 40, 60 ve 30 N.",
  check: "Dik kenarlı kapta hacim A·h, o yüzden taban kuvveti ile su ağırlığı eşit. Kabı suyla birlikte dış destek olmadan terazide tartarsan toplam ağırlığı okursun.",
  pitfall: "Taban kuvvetini, kabın yere uyguladığı toplam kuvvetle karıştırma.",
};

export const fixedDepthVolumeSupplement = {
  title: fixedDepthVolumeTitle,
  figureTitle: fixedDepthVolumeTitle,
  appendSection: true as const,
  paragraphs: ["Bu kez su miktarı yerine tabanın alanını ve suyun yüksekliğini sabit tut. Üç kapta taban su basıncı ve suyun tabana uyguladığı kuvvet eşit. Su miktarı ve suyun ağırlığı farklı.", "Eğik yan yüzeyler yukarı veya aşağı düşey kuvvet aktarabilir. Dik kenarlı kapta su hacmi A·h ve bu düşey katkı sıfır olduğundan iki kuvvet eşit çıkar."],
  summary: "V = A·h olduğunda suyun taban kuvveti ağırlığına eşit. Eğik duvar varsa eşitliği ayrıca kontrol et.",
  examples: [fixedDepthVolumeExample],
};

export const preservedPressureDifferenceTitle = "İki derinlikte ek basıncı karşılaştır";
const exampleDepths = [0.1, 0.3] as const;
export const sourcePascalPressures = (force: number) => pascalGaugePressures(force, exampleDepths);

export const preservedPressureDifferenceFigure: FigureDef = {
  caption: "Piston 0,02 m². Suda iki ölçer arasında 0,20 m düşey fark var.",
  alt: "Kapalı su kabındaki sığ ölçer 0,10 metre, derin ölçer 0,30 metre aşağıda. Sürgüyü artırınca iki ölçer aynı miktarda artar.",
  param: { label: "Pistona ek kuvvet", min: 0, max: 100, step: 20, init: 100, unit: " N" },
  draw: (force) => pascalSensorDrawing(force, exampleDepths, 10.5),
};

const preservedPressureDifferenceExample: WorkedExample = {
  title: "Her ölçere 5000 Pa ekle ve farkı denetle",
  scopeNote: "Ek pratik",
  prompt: "Aynı durgun sudaki iki ölçer 0,10 m ve 0,30 m derinlikte. Üstteki ideal piston suya 5000 Pa ek basınç aktarıyor. Ölçerler arasındaki basınç farkı ne olur? Su 1000 kg/m³ ve g = 10 m/s².",
  strategy: "Önce iki ölçerin sıvı basıncını, sonra ortak piston artışını bul.",
  steps: [
    { label: "İlk ölçümler", expression: "1000 × 10 × 0,10 = 1000 Pa, 1000 × 10 × 0,30 = 3000 Pa", explanation: "İlk fark 2000 Pa. Ölçümler pistona ek kuvvet uygulanmadan önceki su katkılarıdır." },
    { label: "Aynı artışı ekle", expression: "1000 + 5000 = 6000 Pa, 3000 + 5000 = 8000 Pa", explanation: "Kapalı ve durgun su, pistonun uyguladığı basınç artışını iki ölçere de aynı iletir.", figureTitle: preservedPressureDifferenceTitle },
    { label: "Farkı kontrol et", expression: "8000 − 6000 = 2000 Pa", explanation: "İki noktaya aynı değer eklendiği için çıkarırken ortak artış sadeleşir." },
  ],
  answer: "Ölçerler arasındaki 2000 Pa fark korunur.",
  check: "Derinlik farkından doğrudan 1000 × 10 × 0,20 = 2000 Pa hesaplanabilir.",
  pitfall: "Pascal ilkesi basınç artışını eşitler. Farklı derinlikteki toplam basınçları eşitlemez.",
};

export const preservedPressureDifferenceSupplement = {
  title: preservedPressureDifferenceTitle,
  figureTitle: preservedPressureDifferenceTitle,
  appendSection: true as const,
  paragraphs: ["0,10 m ve 0,30 m derinlikteki ölçerler arasında 0,20 m düşey fark var. Suya ait basınç farkı 2000 Pa. Pistonun oluşturduğu artışı değiştirirken derinlikler aynı kalır.", "Pistona 100 N ekleyince 0,02 m² alanda 5000 Pa oluşur. İki ölçüm 6000 Pa ve 8000 Pa olur. İlk 2000 Pa fark değişmez."],
  summary: "Piston 5 kPa eklerken iki ölçer 6 ve 8 kPa. Fark her durumda 2 kPa.",
  examples: [preservedPressureDifferenceExample],
};
