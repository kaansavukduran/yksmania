import { snellState } from "./forge014Physics";
import type { GuideSection, WorkedExample } from "./guides/types";

export const criticalFourTitle = "Camdan havaya dört geliş açısı";
export const criticalFourSolutionTitle = "Sınır açısındaki yatay ışın";

const glass = 1.5;
const air = 1;
const critical = snellState(glass, air, 0).criticalAngle!;
export const criticalFourPaths = [
  { title: "Dik geliş", angle: 0, reading: "Yön değişmeden havaya geçer." },
  { title: "Sınırın altında", angle: 30, reading: "Havaya geçer ve normalden uzaklaşır." },
  { title: "Tam sınırda", angle: critical, reading: "Kırılma açısı 90°. Işın sınır boyunca gösterilir." },
  { title: "Sınırın üstünde", angle: 50, reading: "Camda tam yansır. Havaya giden ışın çizilmez." },
] as const;

export function criticalPath(step: number) {
  const path = criticalFourPaths[step] ?? criticalFourPaths[0];
  return { ...path, state: snellState(glass, air, path.angle) };
}

export const criticalFourSection: GuideSection = {
  title: criticalFourTitle,
  figureTitle: criticalFourTitle,
  paragraphs: [
    "Camın indisi 1,5, havanın indisi 1 alınsın. Camdan havaya ilerleyen ışında sin r = 1,5 sin i olur. Önce yönü kontrol et. Havadan cama geçişte bu iki ortam arasında tam iç yansıma olmaz.",
    "Geliş açısı 0° iken doğrultu değişmez. 30° gelişte r yaklaşık 48,6° olur. Sınır açısında r tam 90° olur. Daha büyük geliş açısında havaya yayılan kırılan ışın yoktur ve ışın camda geri yansır.",
    "Dik ve sınır altı adımlarında çizim geçen ışının yolunu gösterir. Ara yüzeyde ayrıca kısmi yansıma olabilir. Sınırdaki yatay çizgi ışın modelinin limitidir.",
  ],
  table: {
    layout: "table",
    headers: ["Geliş", "Işının yolu"],
    rows: criticalFourPaths.map(path => [path.title, path.reading]),
  },
};

export const criticalFourExample: WorkedExample = {
  title: "Cam ve hava sınırında yatay ışın",
  prompt: "Camın indisi 1,5 ve havanın indisi 1. Camdan gelen bir ışının kırılma açısı 90° ise gelme açısı yaklaşık kaç derecedir?",
  strategy: "Sınır açısı için sin r = 1 yaz ve sin i’yi bul.",
  steps: [
    { label: "Oran", expression: "1,5 sin i = 1 sin 90°", explanation: "90° normalden ölçülür. Kırılan yol yüzeye paraleldir." },
    { label: "Sınır açısı", expression: "sin i = 2/3, i ≈ 41,8°", explanation: "Bu açıda ışın geometrik modelde sınır boyunca çizilir.", figureTitle: criticalFourSolutionTitle },
  ],
  answer: "Yaklaşık 41,8°; bu cam–hava sınır açısıdır.",
  check: "41,8° normalden ölçülen geliş, 90° normalden ölçülen kırılma açısıdır.",
  pitfall: "Kırılma açısı 90° olduğu için geliş açısını da 90° sanmak.",
};
