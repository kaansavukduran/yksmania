import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, seg, txt, v, type FigureDef, type V } from "./sectionFigures/figureKit";

export const roadDistancesTitle = "İki yola olan dik uzaklıkları karşılaştır";
export const roadDistancesExampleTitle = "Yol değişince yakınlık sırası değişir";

type Road = "main" | "side";
const names = ["A", "B", "C"];
const points = (c: number): V[] => [v(2, 6), v(5, 2), v(c, 4)];
const roadName: Record<Road, string> = { main: "Ana yol", side: "Ara yol" };

export function perpendicularRoadDistances(c: number, road: Road) {
  return points(c).map(([x, y], i) => ({
    name: names[i], from: v(x, y), to: road === "main" ? v(0, y) : v(x, 0),
    distance: Math.abs(road === "main" ? x : y),
  }));
}

function ranked(legs: ReturnType<typeof perpendicularRoadDistances>) {
  const sorted = [...legs].sort((a, b) => a.distance - b.distance);
  return sorted.map(({ name, distance }, i) => {
    if (i === 0) return `${name} (${distance})`;
    const sign = distance === sorted[i - 1].distance ? "=" : "<";
    return ` ${sign} ${name} (${distance})`;
  }).join("");
}

export const roadDistancesFigure: FigureDef = {
  caption: "Önce hangi yola bakacağını seç. C’nin yatay konumunu değiştir ve dik uzaklık sırasını yeniden oku.",
  alt: "Düşey çizgi ana yol, yatay çizgi ara yol. Bahçede A, B ve C noktaları var. Seçilen yola doğru her noktadan bir dik çizgi iner. Altındaki sıra, üç dikmenin uzunluğunu karşılaştırır.",
  param: { label: "C’nin yatay konumu", min: 1, max: 8, step: 1, init: 7, unit: "birim" },
  steps: ["Ana yola bak", "Ara yola bak"],
  draw: (c, step) => {
    const road = step === 0 ? "main" : "side";
    const legs = perpendicularRoadDistances(c, road);
    return {
      els: [
        seg(v(0, 0), v(0, 7.6), { tone: step === 0 ? "ink" : "muted", bold: true }),
        seg(v(0, 0), v(8.8, 0), { tone: step === 1 ? "ink" : "muted", bold: true }),
        txt(v(0, 7.6), "Ana yol", "n", { bold: true }),
        txt(v(6.4, 0), "Ara yol", "s", { bold: true }),
        ...legs.flatMap(({ name, from, to }) => [
          seg(from, to, { tone: "a", dash: true }),
          circle(from, 0.1, { tone: "ink", fill: "ink" }),
          txt(from, name, "ne", { bold: true }),
        ]),
      ],
      readout: [`${roadName[road]}, yakından uzağa: ${ranked(legs)}.`, step === 0
        ? "Yatay fark değişince düşey yola olan dik uzaklık değişir."
        : "C yalnız yatay hareket ediyor. Yatay yola olan dik uzaklığı 4 birim kalır."],
    };
  },
};

const roadDistancesExample: WorkedExample = {
  title: roadDistancesExampleTitle,
  prompt: "A(2; 6), B(5; 2) ve C(7; 4) noktaları bahçede. Ana yol x = 0, ara yol y = 0 doğrusu. Her yola göre noktaları yakından uzağa sırala.",
  strategy: "Yola paralel farkı kullanma. Yola dik olan farkın mutlak değerini al.",
  steps: [
    { label: "Düşey ana yola bak", explanation: "Dikmeler yataydır. Uzaklıklar A için 2, B için 5, C için 7 birimdir.", figureTitle: roadDistancesTitle },
    { label: "Yatay ara yola bak", explanation: "Dikmeler düşeydir. Uzaklıklar A için 6, B için 2, C için 4 birimdir.", figureTitle: roadDistancesTitle },
    { label: "Eşit uzaklığı sınayarak kontrol et", explanation: "C’nin yatay konumunu 2 yap. Ana yolda A ile C eşit uzaklıkta olur. Ara yoldaki sıra değişmez." },
  ],
  answer: "Ana yol için A, B, C. Ara yol için B, C, A.",
  check: "Her uzaklık, nokta ile yol arasında çizilen dikmenin uzunluğudur.",
  pitfall: "Yolun köşesinden noktaya uzaklığı ölçmek. Sorulan, bir noktadan doğruya dik uzaklıktır.",
};

export const roadDistancesSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: roadDistancesTitle,
  figureTitle: roadDistancesTitle,
  paragraphs: [
    "Bir noktadan doğruya uzaklık, doğruya çizilen dikmenin uzunluğudur. Düşey bir doğrunun üstündeki en yakın nokta, aynı yükseklikte bulunur. Bu yüzden fark yatay ölçülür.",
    "x = 0 doğrusuna uzaklık |x|, y = 0 doğrusuna uzaklık |y|’dir. Yol değişince ölçtüğün koordinat değişir. Bir noktayı yola paralel kaydırırsan o noktadan yola olan uzaklık sabit kalır.",
  ],
  summary: "Yola dik eksendeki farkın mutlak değerini al. Yatay ve düşey yollardaki sıraları ayrı kur.",
  appendSection: true,
  examples: [roadDistancesExample],
};
