import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, dist, fmt, pt, right, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const rangeTitle = "Uzaklık sınırı haritada bir çemberdir";
export const scaleTitle = "Haritadaki uzaklığı kilometreye çevir";
export const rangeExampleTitle = "Sınır içindeki en uzak noktayı bul";
export const scaleExampleTitle = "Bilinen yolu ölçü olarak kullan";

const origin = v(0, 0);
const villages = [
  { label: "A", point: v(2, 2) },
  { label: "B", point: v(2, -3) },
  { label: "C", point: v(-1, -4) },
  { label: "D", point: v(-3, -1) },
  { label: "E", point: v(-3, 3) },
];

export function reachableVillages(radius: number) {
  return villages.map(({ label, point }) => {
    const squared = point[0] ** 2 + point[1] ** 2;
    return { label, point, squared, inside: Math.sqrt(squared) <= radius };
  });
}

const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
const grid = ticks.flatMap((i) => [
  seg(v(i, -5), v(i, 5), { tone: "muted", thin: true }),
  seg(v(-5, i), v(5, i), { tone: "muted", thin: true }),
]);

export const rangeFigure: FigureDef = {
  caption: "Sınırı değiştir. Bir kare kenarı 1 km. Dolu noktalara ulaşılabilir. Çemberin üzerindeki noktalar da dahildir.",
  alt: "O merkezli menzil çemberinin çevresinde A, B, C, D ve E noktaları var. Çizimin altında her noktanın uzaklığı ve ulaşılabilen en uzak nokta yazılıdır.",
  param: { label: "Uçuş sınırı (km)", min: 2.5, max: 5, step: 0.25, init: 4 },
  draw: (radius) => {
    const rows = reachableVillages(radius);
    const furthest = [...rows].sort((a, b) => b.squared - a.squared).find(({ inside }) => inside);
    return {
      els: [
        ...grid,
        circle(origin, radius, { tone: "a", bold: true }),
        pt(origin, "O", "nw", "ink"),
        ...rows.map(({ label, point, inside }) => ({
          k: "pt" as const, p: point, label, at: "ne" as const, tone: "ink" as const, hollow: !inside,
        })),
      ],
      readout: [
        rows.map(({ label, point: [x, y], squared, inside }) =>
          `${label} (${fmt(x)}; ${fmt(y)}): √${squared} km${inside ? ", ulaşılır" : ", sınır dışı"}`).join(" · "),
        furthest ? `En uzak ulaşılabilir nokta ${furthest.label}.` : "Bu sınırda hiçbir noktaya ulaşılamaz.",
      ],
    };
  },
};

const mapA = v(2, 8);
const mapB = v(10, 14);
const mapC = v(7, 20);

export function mapScale(referenceKm: number) {
  const ab = dist(mapA, mapB);
  const ac = dist(mapA, mapC);
  const unitKm = referenceKm / ab;
  return { ab, ac, unitKm, acKm: ac * unitKm };
}

export const scaleFigure: FigureDef = {
  caption: "Önce AB üzerindeki ölçüyü kur, sonra AC’ye uygula. Sürgü, bilinen AB uzunluğunu değiştirir.",
  alt: "A, B ve C aynı ölçekte gösterilir. Seçili doğru parçasına paralel yatay ve düşey kesikli çizgiler koordinat farklarını gösterir. Dik açı işareti bu çizgilerin birleşimindedir.",
  param: { label: "AB’nin bilinen uzunluğu (km)", min: 4, max: 9, step: 0.5, init: 6 },
  steps: ["AB’yi ölç", "Ölçeği AC’ye uygula"],
  draw: (referenceKm, step) => {
    const { ab, ac, unitKm, acKm } = mapScale(referenceKm);
    const [x, y] = step === 0 ? mapB : mapC;
    const target = v(x, y);
    const corner = v(x, mapA[1]);
    const inactive = step === 0 ? mapC : mapB;
    return {
      els: [
        seg(mapA, inactive, { tone: "muted", thin: true }),
        seg(mapA, target, { tone: "a", bold: true }),
        seg(mapA, corner, { tone: "b", dash: true }),
        seg(corner, target, { tone: "b", dash: true }),
        right(corner, mapA, target, "b"),
        txt(v((mapA[0] + x) / 2, mapA[1]), String(x - mapA[0]), "s", { small: true }),
        txt(v(x, (mapA[1] + y) / 2), String(y - mapA[1]), "e", { small: true }),
        pt(mapA, "A", "sw", "ink"),
        pt(mapB, "B", "ne", "ink"),
        pt(mapC, "C", "nw", "ink"),
      ],
      readout: [
        "A (2; 8), B (10; 14), C (7; 20).",
        step === 0
          ? `AB = √(8² + 6²) = ${ab} birim. ${fmt(referenceKm)} km ÷ ${ab} = birim başına ${fmt(unitKm, 2)} km.`
          : `AC = √(5² + 12²) = ${ac} birim. ${ac} × ${fmt(unitKm, 2)} = ${fmt(acKm, 2)} km.`,
      ],
    };
  },
};

const rangeExample: WorkedExample = {
  title: rangeExampleTitle,
  prompt: "Başlangıç O (0; 0). Kare kenarı 1 km. A (2; 2), B (2; −3), C (−1; −4), D (−3; −1), E (−3; 3). En çok 4 km uçabilen bir aracın ulaşabildiği en uzak nokta hangisidir?",
  strategy: "Önce menzil koşulunu uygula. Sonra kalan doğru uzaklıkları karşılaştır.",
  steps: [
    { label: "Kareli uzaklıkları yaz", explanation: "Yatay ve düşey farkların karelerini topla. A: 8, B: 13, C: 17, D: 10, E: 18." },
    { label: "Çember sınırını kullan", explanation: "d ≤ 4 koşulu d² ≤ 16 ile aynı. A, B ve D ulaşılabilir.", figureTitle: rangeTitle },
    { label: "Kalan uzaklıkları karşılaştır", explanation: "8, 13 ve 10’un en büyüğü 13. Ulaşılabilir seçeneklerin en uzağı B." },
  ],
  answer: "B noktası, √13 km.",
  check: "√13 < 4, √17 ve √18 ise 4’ten büyük.",
  pitfall: "Yatay ve düşey adımları toplarsan köşeli güzergâhı ölçersin. Soru iki nokta arasındaki doğru uzaklığını kullanır.",
};

const scaleExample: WorkedExample = {
  title: scaleExampleTitle,
  prompt: "A (2; 8) ile B (10; 14) arası gerçekte 6 km. Aynı ölçekte C (7; 20) yer alıyor. A ile C arasındaki doğru uzaklığı kaç kilometredir?",
  strategy: "Önce bildiğin AB uzunluğundan bir koordinat biriminin kaç kilometre olduğunu bul.",
  steps: [
    { label: "AB’yi koordinatla ölç", explanation: "Yatay fark 8, düşey fark 6. Pisagor: √(64 + 36) = 10 birim.", figureTitle: scaleTitle },
    { label: "Birim ölçeğini bul", explanation: "6 km ÷ 10 birim = birim başına 0,6 km." },
    { label: "AC’yi ölç ve dönüştür", explanation: "Farklar 5 ile 12 ve √(25 + 144) = 13 birim. 13 × 0,6 = 7,8 km.", figureTitle: scaleTitle },
  ],
  answer: "7,8 km.",
  check: "AC, AB’nin 13/10 katı. 6 × 13/10 = 7,8.",
  pitfall: "Haritadaki 13 koordinat birimini doğrudan 13 km diye okuma. Ölçek önce AB’den bulunur.",
};

export const coordinateMapSupplements: (GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] })[] = [
  {
    title: rangeTitle,
    figureTitle: rangeTitle,
    paragraphs: [
      "Bir noktadan her yönde aynı doğru uzaklığı alırsan çember oluşur. d² = (Δx)² + (Δy)². Çemberin içindeki ve üzerindeki noktalar en çok r km koşulunu sağlar.",
      "Kareköklü uzaklıkları karşılaştırırken karelerine bakabilirsin. Önce d² ≤ r² ile sınır dışındakileri ele, sonra kalanların en büyüğünü bul.",
    ],
    summary: "Doğru uzaklığının karesi, iki koordinat farkının karelerinin toplamıdır. d² ≤ r², menzile dahil noktaları seçer.",
    appendSection: true,
    examples: [rangeExample],
  },
  {
    title: scaleTitle,
    figureTitle: scaleTitle,
    paragraphs: [
      "Yatay ve düşey farkların karelerini topla, sonra karekök al. Koordinat birimi kilometre cinsinden verilmemişse bilinen gerçek mesafeyi aynı parçanın koordinat uzaklığına böl.",
      "Birim başına kilometreyi diğer doğru parçalarına da uygula. Şekildeki kesikli kolları kullanarak her parçanın yatay ve düşey farkını ayrı oku.",
    ],
    summary: "km/birim = bilinen gerçek uzaklık ÷ koordinat uzaklığı. Yeni gerçek uzaklık = yeni koordinat uzaklığı × km/birim.",
    appendSection: true,
    examples: [scaleExample],
  },
];
