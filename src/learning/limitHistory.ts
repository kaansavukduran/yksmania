import type { GuideSection, WorkedExample } from "./guides/types";

export const limitHistoryTitle = "İç çokgenin alanı daire alanına nasıl yaklaşır?";
export const limitHistoryExampleTitle = "On iki kenarın alan eksiğini bul";

const areaFormat = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 4 });
export const formatPolygonArea = (value: number) => areaFormat.format(value);

export function unitInscribedPolygon(sides: number) {
  const angle = 2 * Math.PI / sides;
  const area = sides * Math.sin(angle) / 2;
  const vertices = Array.from({ length: sides }, (_, index): [number, number] => [
    Math.cos(index * angle),
    Math.sin(index * angle),
  ]);
  return { area, gap: Math.PI - area, vertices };
}

export const limitHistoryTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kenar", "İç alan (birim²)", "Eksik alan (birim²)"],
  rows: [4, 6, 12, 24].map((sides) => {
    const { area, gap } = unitInscribedPolygon(sides);
    return [String(sides), formatPolygonArea(area), formatPolygonArea(gap)];
  }),
};

export const limitHistoryExample: WorkedExample = {
  title: limitHistoryExampleTitle,
  prompt: "Yarıçapı 1 olan dairenin içine düzgün 12 kenarlı çokgen çiziliyor. Çokgenin alanı ve daireden eksik kalan alan ne kadardır?",
  strategy: "Merkezle köşeleri birleştir. Eş üçgenleri say, sonra daireyle karşılaştır.",
  steps: [
    { label: "Merkez açısını bul", explanation: "On iki eş parçanın her birinin merkez açısı 360°/12 = 30° olur.", figureTitle: limitHistoryTitle },
    { label: "On iki üçgeni topla", explanation: "Üçgenin merkezden çıkan iki kenarı 1’er birimdir. Aralarındaki açıyla alan ½ × 1 × 1 × sin 30° = ¼ birim².", expression: "12 × ¼ = 3 birim²" },
    { label: "Eksik alanı hesapla", explanation: "Birim dairenin alanı π. İç çokgenin kaplamadığı alan π − 3, yaklaşık 0,1416 birim²." },
  ],
  answer: "Çokgen 3 birim², eksik alan π − 3 birim².",
  check: "Kenar sayısını 24 yap. İç alan yaklaşık 3,1058, eksik alan yaklaşık 0,0358 birim² olur.",
  pitfall: "Şekilde daireye yaklaşan çokgeni daireyle eş alanlı sayma. Sonlu kenar sayısında arada alan kalır.",
};
