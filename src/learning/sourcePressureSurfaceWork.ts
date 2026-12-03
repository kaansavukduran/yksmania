import type { WorkedExample } from "./guides/types";
import { waterPressureKPa } from "./mebiHydrostaticFilling";
import { fmt, poly, seg, txt, v, vec, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const hydraulicWorkTitle = "Pistonlarda kuvvet, yol ve iş";
export const wallForceTitle = "Tabanı ve düşey yan yüzeyi karşılaştır";

const smallAreaCm2 = 5;
const wideAreaCm2 = 100;
const pistonForceN = 60;
const ratio = wideAreaCm2 / smallAreaCm2;
const baseArea = 0.20;
const wallWidth = 0.50;

export function hydraulicTransfer(smallDistanceCM: number) {
  const wideDistanceCM = smallDistanceCM / ratio;
  const wideForce = pistonForceN * ratio;
  return {
    wideForce,
    wideDistanceCM,
    transferredCM3: smallAreaCm2 * smallDistanceCM,
    inputWork: pistonForceN * smallDistanceCM / 100,
    outputWork: wideForce * wideDistanceCM / 100,
  };
}

export function wallAndBaseForces(depthCM: number) {
  const depth = depthCM / 100;
  const peakKPa = waterPressureKPa(depth);
  const meanKPa = peakKPa / 2;
  const wetArea = wallWidth * depth;
  return { depth, peakKPa, meanKPa, wetArea, baseForce: peakKPa * 1000 * baseArea, wallForce: meanKPa * 1000 * wetArea };
}

const plate = (x: number, width: number, y: number, tone: Tone = "a") =>
  poly([v(x, y), v(x + width, y), v(x + width, y + 0.3), v(x, y + 0.3)], { tone, fill: tone });

export const pressureSurfaceWorkFigures: Record<string, FigureDef> = {
  [hydraulicWorkTitle]: {
    caption: "Önce alan oranını, sonra pistonların yer değiştirmesini izle. İdeal hesapta yükseklik farkının etkisi ihmal edilir.",
    alt: "Şemada aynı düzeyde başlayan iki piston var. Dar piston aşağı inerken geniş piston daha kısa bir mesafe yukarı kalkar. Sağ ve sol hareketler aktarılan aynı sıvı hacminden hesaplanır.",
    param: { label: "Küçük pistonun inişi", min: 0, max: 20, step: 5, init: 20, unit: " cm" },
    draw: (smallDistance) => {
      const { wideForce, wideDistanceCM, transferredCM3, inputWork, outputWork } = hydraulicTransfer(smallDistance);
      const wideLeft = 4.65;
      const narrowWidth = 0.92;
      const wideWidth = narrowWidth * Math.sqrt(ratio);
      const wideRight = wideLeft + wideWidth;
      const yLeft = 4.55 - smallDistance * 0.115;
      const yRight = 4.55 + wideDistanceCM * 0.115;
      return {
        els: [
          poly([v(0, 0), v(wideRight, 0), v(wideRight, yRight), v(wideLeft, yRight), v(wideLeft, 1.15), v(narrowWidth, 1.15), v(narrowWidth, yLeft), v(0, yLeft)], { tone: "b", fill: "b", thin: true }),
          poly([v(0, 6), v(0, 0), v(wideRight, 0), v(wideRight, 6)], { open: true, bold: true }),
          poly([v(narrowWidth, 6), v(narrowWidth, 1.15), v(wideLeft, 1.15), v(wideLeft, 6)], { open: true, bold: true }),
          seg(v(-0.12, 4.55), v(wideRight + 0.12, 4.55), { tone: "muted", dash: true, thin: true }),
          plate(0, narrowWidth, yLeft),
          plate(wideLeft, wideWidth, yRight),
          txt(v(narrowWidth / 2, 6.0), "5 cm²", "n", { small: true }),
          txt(v(wideLeft + wideWidth / 2, 6.0), "100 cm²", "n", { small: true }),
        ],
        readout: [
          `60 N ile geniş pistonda ${fmt(wideForce)} N. Dar piston ${smallDistance} cm iner, geniş piston ${fmt(wideDistanceCM, 2)} cm çıkar.`,
          `Taşınan hacim ${transferredCM3} cm³. Verilen ve alınan ideal iş ${fmt(inputWork, 2)} J ve ${fmt(outputWork, 2)} J.`,
        ],
      };
    },
  },
  [wallForceTitle]: {
    caption: "Tankta su derinliğini değiştir. Taban boyunca basınç aynı, duvarda derinlikle artar.",
    alt: "Dikdörtgen kapta su ve sağ yan duvar boyunca dört sağa dönük basınç oku. Derine indikçe basınç okları uzar. Yatay taban alanı 0,20 m², bu yan duvarın eni 0,50 m.",
    param: { label: "Su yüksekliği", min: 20, max: 80, step: 10, init: 60, unit: " cm" },
    draw: (depthCM) => {
      const { depth, peakKPa, meanKPa, wetArea, baseForce, wallForce } = wallAndBaseForces(depthCM);
      const y = depth * 9;
      return {
        els: [
          poly([v(0, 0), v(4, 0), v(4, y), v(0, y)], { tone: "b", fill: "b", thin: true }),
          poly([v(0, 7.5), v(0, 0), v(4, 0), v(4, 7.5)], { open: true, bold: true }),
          ...[0.2, 0.4, 0.6, 0.8].map((fraction) => vec(v(4, y * (1 - fraction)), v(4 + peakKPa * fraction / 2, y * (1 - fraction)), { tone: "c", bold: true })),
          seg(v(4, y / 2), v(8, y / 2), { tone: "muted", dash: true, thin: true }),
          txt(v(0, y + 0.18), "Su yüzeyi", "nw", { small: true }),
          txt(v(2, -0.32), "Taban", "s", { small: true }),
          txt(v(7.9, y / 2), `Ort. ${fmt(meanKPa)} kPa`, "ne", { small: true }),
        ],
        readout: [
          `Taban her noktada ${fmt(peakKPa)} kPa. ${fmt(peakKPa)} kPa × 0,20 m² = ${fmt(baseForce)} N.`,
          `Duvarda ortalama ${fmt(meanKPa)} kPa, ıslak alan ${fmt(wetArea, 2)} m². Yan kuvvet ${fmt(wallForce)} N.`,
        ],
      };
    },
  },
};

const examples: WorkedExample[] = [
  {
    title: "Büyük pistonun kuvvetini ve kısa yolunu bul",
    scopeNote: "Ek pratik",
    prompt: "Aynı seviyede başlayan ideal iki pistonun alanları 5 ve 100 cm². Küçüğe 60 N uygulanıyor. Küçük piston 20 cm inerken büyük kuvveti ve hareketi bul. Sürtünme, ağırlık ve hareketle oluşan yükseklik farkı ihmal.",
    strategy: "Önce aynı basınç artışını, sonra aynı taşınan sıvı hacmini kullan.",
    steps: [
      { label: "Kuvvet", expression: "60 × 100 / 5 = 1200 N", explanation: "Geniş alan, aynı basınç artışıyla daha büyük kuvveti dengeler.", figureTitle: hydraulicWorkTitle },
      { label: "Hacim", expression: "5 × 20 = 100 × x", explanation: "Sıvı sıkışmaz. Küçüğün verdiği 100 cm³ ile büyüğün aldığı hacim eşit." },
      { label: "İş", expression: "60 × 0,20 = 1200 × 0,01 = 12 J", explanation: "Geniş piston 1 cm hareket eder. İdeal iş korunur." },
    ],
    answer: "1200 N ve 1 cm.",
    check: "Geniş alan 20 kat, hareket 1/20. Bu iki oran iş çarpımında birbirini götürür.",
    pitfall: "Alanla birlikte hem kuvveti hem yolu büyütme.",
  },
  {
    title: "Yatay taban ile ıslak duvarı ayrı hesapla",
    scopeNote: "Ek pratik",
    prompt: "Açık dikdörtgen tankta su 0,60 m derin, taban 0,20 m², bir yan duvarın eni 0,50 m. Su 1000 kg/m³ ve g = 10 m/s². Yalnız suyun tabana ve o duvara uyguladığı net kuvvetleri bul.",
    strategy: "Tabanın bir derinliği var. Duvarın her derinliğinde basınç farklı olduğu için ortalama al.",
    steps: [
      { label: "Taban", expression: "1000 × 10 × 0,60 × 0,20 = 1200 N", explanation: "Yatay tabanın bütün noktaları 0,60 m derinde.", figureTitle: wallForceTitle },
      { label: "Ortalama", expression: "(0 + 6000) / 2 = 3000 Pa", explanation: "Eş genişlikli duvarda basınç 0’dan 6000 Pa’ya doğrusal artar." },
      { label: "Yan duvar", expression: "3000 × (0,50 × 0,60) = 900 N", explanation: "Kuvvet duvara dik. Islak alan 0,30 m²." },
    ],
    answer: "Tabana 1200 N, yan duvara 900 N.",
    check: "Orta derinlik 0,30 m alınırsa ortalama basınç yine 3000 Pa.",
    pitfall: "Dipteki 6000 Pa’yı bütün duvara uygulamak sonucu ikiye katlar.",
  },
];

export const pressureSurfaceWorkSupplements = [
  {
    title: hydraulicWorkTitle,
    figureTitle: hydraulicWorkTitle,
    appendSection: true as const,
    paragraphs: ["İdeal pistonlarda eşit basınç artışı, büyük alanda büyük kuvvet demektir. Sıvının hacmi korunduğundan küçük pistonun verdiği hacim aynı anda büyük pistonun altında açılır.", "Pistonların yükseklik farkından doğan sıvı basıncı, sürtünme veya piston ağırlığı önemliyse denge denklemine bu etkiler de eklenir."],
    summary: "5 ve 100 cm² için 60 N → 1200 N. 20 cm giriş → 1 cm çıkış. İki tarafta 12 J.",
  },
  {
    title: wallForceTitle,
    figureTitle: wallForceTitle,
    appendSection: true as const,
    paragraphs: ["Yatay tabanda tek derinlik bulunduğundan basınç sabit. Düz ve eş genişlikli yan yüzde serbest yüzeyden aşağı inerken katkı doğrusal büyür.", "Bu yüzden yan kuvvet hesabında orta derinlikteki basıncı ıslak alanla çarpabilirsin. İki yüzü de aynı hava basıncı etkilediği için yalnız suyun katkısı karşılaştırılır."],
    summary: "Su yüksekliği 0,60 m iken taban kuvveti 1200 N. Yan duvarın ortalama basıncı 3000 Pa ve kuvveti 900 N.",
    examples,
  },
];
