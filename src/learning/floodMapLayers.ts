import type { WorkedExample } from "./guides/types";

export const floodMapTitle = "Nokta, çizgi ve alanı aynı haritada sorgula";
export const mapPlaces = [
  { name: "Ev", x: 4, y: 4 },
  { name: "Sağlık ocağı", x: 2, y: 6 },
  { name: "Okul", x: 8, y: 5 },
] as const;
export const mapRoutes = [
  { name: "Alt yol", y: 4.5, minX: 1, maxX: 9 },
  { name: "Üst yol", y: 7, minX: 1, maxX: 9 },
] as const;
export const river = [[5, 1], [5.3, 3], [5, 4.4], [5.5, 6], [5.25, 8]] as const;

export function floodBounds(halfWidth: number) {
  return { minX: 5 - halfWidth, maxX: 5 + halfWidth, minY: 3, maxY: 5.5 };
}

export function floodMapQuery(halfWidth: number) {
  const { minX, maxX, minY, maxY } = floodBounds(halfWidth);
  return {
    places: mapPlaces.filter(({ x, y }) => x >= minX && x <= maxX && y >= minY && y <= maxY).map(({ name }) => name),
    routes: mapRoutes.filter(({ y, minX: roadLeft, maxX: roadRight }) => y >= minY && y <= maxY && roadRight >= minX && roadLeft <= maxX).map(({ name }) => name),
  };
}

export const floodMapTable = {
  headers: ["Veri", "Gösterim", "Bu modeldeki soru"],
  rows: [
    ["Ev, sağlık ocağı, okul", "Nokta", "Yapının yeri işaretli alanın içinde mi?"],
    ["Yol ve akarsu", "Çizgi", "Hangi yol işaretli alanla kesişir?"],
    ["Taşkın sınırı", "Alan", "Nerede içi, sınırı ve dışı ayrılır?"],
  ],
  layout: "table" as const,
};

export const floodMapExample: WorkedExample = {
  title: "Haritada hangi yer ve yol taşkınla çakışıyor?",
  prompt: "Öğretim haritasında taşkın şeridi yarı genişliği 2 göreli birim. Üç yerin noktalarını ve iki yolun çizgilerini taşkın alanıyla karşılaştır. Hangi yer alanın içinde ve hangi yol alanla kesişiyor?",
  strategy: "İlk olarak alan katmanını aç. Noktalarda içeride kalmaya, çizgilerde ortak bir bölüm olup olmadığına bak.",
  steps: [
    { label: "Noktaları alanla karşılaştır", explanation: "Yalnız Ev işareti taşkın alanı içinde.", figureTitle: floodMapTitle },
    { label: "Yolun tamamına bak", explanation: "Alt yolun uçları dışarıda kalır. Çizginin ortasından bir parça yine de alanı keser." },
    { label: "Diğer yolu denetle", explanation: "Üst yol, alan sınırının kuzeyinde kalır ve alanla kesişmez." },
  ],
  answer: "Ev alanın içinde. Alt yol alanla kesişiyor.",
  check: "Yarı genişliği 3 olduğunda Okul sınır üzerinde kalır. Model sorgusu sınırı alanın parçası kabul eder.",
  pitfall: "Yolun iki ucu dışarıdayken tamamının alan dışında olduğunu varsaymak.",
};
