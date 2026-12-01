import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt, poly, pt, seg, v, type FigureDef } from "./sectionFigures/figureKit";

export const gridSightLinesTitle = "Kareli planda görüş çizgisi";
export const gridSightLinesLesson = "tyt-geo-temel-acilar-031";

const targetColumn = 5;
const fenceBottom = 0;
const fenceTop = 6;
const obstacle = [v(2, 2), v(3, 2), v(3, 3), v(2, 3)];
const observers = { P: v(0, 2), Q: v(0, 6) } as const;

type Observer = keyof typeof observers;

function limitingCorners(observer: Observer) {
  const [x, y] = observers[observer];
  const projections = obstacle.map((corner) => ({
    corner,
    height: y + (corner[1] - y) * (targetColumn - x) / (corner[0] - x),
  }));
  projections.sort((a, b) => a.height - b.height);
  return [projections[0], projections[projections.length - 1]] as const;
}

export function gridSightBand(observer: Observer): readonly [number, number] {
  const [lower, upper] = limitingCorners(observer);
  return [lower.height, upper.height];
}

export function gridSightBlocked(observer: Observer, height: number): boolean {
  const [lower, upper] = gridSightBand(observer);
  return lower <= height && height <= upper;
}

const grid = [
  ...Array.from({ length: targetColumn + 1 }, (_, x) =>
    seg(v(x, fenceBottom), v(x, fenceTop), { tone: "muted", thin: true })),
  ...Array.from({ length: fenceTop + 1 }, (_, y) =>
    seg(v(0, y), v(targetColumn, y), { tone: "muted", thin: true })),
];

const phases = ["P’den bak", "P’nin kör bölgesini çiz", "Q’nun görüşünü karşılaştır"];

export const gridSightLinesFigure: FigureDef = {
  alt: "Gözlemciler P (0, 2) ve Q (0, 6). Engel, yatayda ve düşeyde 2 ile 3 arasında kalan kare. H hedefi, sağ kenarda x = 5 doğrusu üzerinde. Gözlemci ile H arasındaki doğru parçası ve engelin arkasında kalan aralık adımlarla gösterilir.",
  caption: "Hedefi sağ kenar boyunca kaydır. Kesikli çizgi engelle karşılaşan görüş çizgisidir. İkinci adımda engelin en dış köşelerinden geçen sınırları çiz, son adımda Q’dan aynı hedefe bak. Renkli alan engelin arkasındaki kör bölgedir.",
  param: { label: "Hedefin yüksekliği", min: fenceBottom, max: fenceTop, step: 0.5, init: 4 },
  steps: phases,
  draw: (height, step) => {
    const observer = step === 2 ? "Q" : "P";
    const source = observers[observer];
    const target = v(targetColumn, height);
    const [lowerLimit, upperLimit] = limitingCorners(observer);
    const lower = lowerLimit.height;
    const upper = upperLimit.height;
    const blocked = gridSightBlocked(observer, height);
    const visibleLower = Math.max(fenceBottom, lower);
    const visibleUpper = Math.min(fenceTop, upper);
    const lowerEdge = lower < fenceBottom
      ? v(targetColumn * (source[1] - fenceBottom) / (source[1] - lower), fenceBottom)
      : v(targetColumn, lower);
    const upperEdge = v(targetColumn, upper);
    // For P the lower ray follows the full bottom edge. Close the shadow along the back of the square.
    const shadowStart = observer === "P" ? obstacle[1] : lowerLimit.corner;
    const backCorner = observer === "P" ? obstacle[2] : obstacle[1];
    const shadow = [
      shadowStart, ...(lower < fenceBottom ? [lowerEdge] : []), v(targetColumn, visibleLower),
      upperEdge, upperLimit.corner, backCorner,
    ];
    const range = `${fmt(visibleLower)}–${fmt(visibleUpper)}`;
    return {
      els: [
        ...grid,
        ...(step === 0 ? [] : [
          poly(shadow, {
            tone: "muted", fill: "b", bare: true,
          }),
          seg(source, lowerEdge, { tone: "ink", thin: true, dash: true }),
          seg(source, upperEdge, { tone: "ink", thin: true, dash: true }),
          seg(v(targetColumn, visibleLower), v(targetColumn, visibleUpper), { tone: "warn", bold: true }),
        ]),
        poly(obstacle, { tone: "ink", fill: "a" }),
        seg(source, target, { tone: blocked ? "warn" : "a", dash: blocked, bold: true }),
        pt(observers.P, "P", "w", observer === "P" ? "a" : "muted"),
        pt(observers.Q, "Q", "w", observer === "Q" ? "a" : "muted"),
        pt(target, "H", "e", "ink"),
      ],
      readout: [
        `Hedef yüksekliği ${fmt(height)} birim. ${observer}, H’yi ${blocked ? "göremiyor" : "görüyor"}.`,
        ...(step === 0 ? [] : [`${observer} için sağ kenardaki kör aralık ${range} birim.`]),
        ...(step === 2 ? [`P, bu hedefi ${gridSightBlocked("P", height) ? "göremiyor" : "görüyor"}.`] : []),
      ],
    };
  },
};

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["Görüş çizgisi", "Sonuç"],
  rows: [
    ["Engelin içinden geçiyor", "Hedef görülemez."],
    ["Engelin kenarına değiyor", "Bu örnekte hedef görünmez kabul edilir."],
    ["Engelle hiçbir noktada kesişmiyor", "Hedef görülür."],
  ],
};

const example: WorkedExample = {
  title: "P’nin göremediği noktayı Q tamamlıyor mu?",
  prompt: "P (0; 2) ve Q (0; 6) kareli planın solunda. Engel, yatayda ve düşeyde 2 ile 3 arasındaki karedir. Hedef H (5; 4). H’yi hangi gözlemci görür?",
  strategy: "H ile her gözlemciyi ayrı ayrı bir doğru parçasıyla birleştir.",
  steps: [
    {
      label: "P’nin çizgisini dene",
      explanation: "P’den H’ye çizilen parça engelin içinden geçer. P, H’yi göremez.",
      figureTitle: gridSightLinesTitle,
    },
    {
      label: "Q’nun çizgisini dene",
      explanation: "Q’dan H’ye giden parça engelin üstünden geçer. Q, H’yi görür.",
    },
    {
      label: "İki kör aralığı karşılaştır",
      explanation: "P sağ kenarda 2–4,5 aralığını, Q ise 0–1 aralığını göremez. Bu iki aralık kesişmediği için sağ kenardaki her hedefi en az biri görür.",
    },
  ],
  answer: "Dört birim yükseklikteki H’yi Q görür.",
  check: "Engelle çizgi arasındaki kesişim her gözlemci için ayrı kontrol edilir.",
  pitfall: "Gözlemci engele daha yakın diye hedefi mutlaka göreceğini düşünme.",
};

export const gridSightLinesSupplement = {
  title: gridSightLinesTitle,
  figureTitle: gridSightLinesTitle,
  paragraphs: [
    "Görüş çizgisi, gözlemciyi hedefe bağlayan doğru parçasıdır. Çizgi opak bir engelle karşılaşırsa hedef o gözlemcinin kör bölgesinde kalır.",
    "Gözlemciden engeli en dıştan sınırlayan iki köşeye doğru çizgi çiz. Bu iki sınırın arasında kalan ve engelin arkasında bulunan hedefler görünmez. Köşeye değme durumu için sorudaki kabulü kontrol et.",
    "İki gözlemci için kör bölgeleri ayrı çiz. İkisinin de göremediği hedefler, bu iki bölgenin ortak kısmındadır.",
  ],
  summary: "Hedef için gözlemciyle arasındaki çizgiyi, bütün bölge için engelin dış köşelerinden geçen iki sınırı kontrol et.",
  appendSection: true as const,
  table,
  examples: [example],
};
