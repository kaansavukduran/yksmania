import type { WorkedExample } from "./guides/types";

export const parabolicWaterTitle = "Parabolik engelde yansıyan yollar";
export const parabolicWaterExampleTitle = "İki dalga yolu odağa aynı anda ulaşır mı?";
export const parabolaVertexCm = 5;

export function parabolicReflectionAt(focalDistanceCm: number, y: number) {
  const slope = y / (2 * focalDistanceCm);
  const square = slope ** 2;
  const hitX = parabolaVertexCm - y ** 2 / (4 * focalDistanceCm);
  const focusX = parabolaVertexCm - focalDistanceCm;
  const reflected = [(square - 1) / (1 + square), -2 * slope / (1 + square)] as const;
  const reflectedLength = Math.hypot(focusX - hitX, y);
  return { hitX, focusX, reflected, reflectedLength, pathLength: hitX + reflectedLength };
}

export const parabolicWaterExample: WorkedExample = {
  title: parabolicWaterExampleTitle,
  scopeNote: "Ek pratik",
  prompt: "Aynı doğrusal dalga cephesinden iki yol x = 0 çizgisini birlikte geçiyor. Biri eksende 5 cm sonra, öteki kenarda 4,5 cm sonra parabole ulaşıyor. Bu noktaların odağa uzaklıkları sırasıyla 2 ve 2,5 cm. Su derinliği her yerde aynı. Hangisi odağa önce ulaşır?",
  strategy: "Her yol için gelmeden ve yansıdıktan sonra alınan uzaklıkları topla. Sürat aynıysa aynı yol uzunluğu aynı süreyi verir.",
  steps: [
    { label: "İki yolu topla", expression: "5 + 2 = 7 cm ve 4,5 + 2,5 = 7 cm", explanation: "Kenar parçası engele daha erken ulaşır. O noktadan odağa kalan yol da daha uzun.", figureTitle: parabolicWaterTitle },
    { label: "Süreleri karşılaştır", explanation: "Yol uzunluğu ve yayılma sürati iki durumda da eşit. Bu ideal modelde iki katkı odağa birlikte ulaşır." },
  ],
  answer: "İkisi birlikte ulaşır. Her yol toplam 7 cm’dir.",
  check: "Çizimde odak uzaklığını 2 cm seç. Eksen yolu ile kenar yolu için aynı toplamı oku.",
  pitfall: "Yalnız engele kadar olan yolu karşılaştırırsan yansıdıktan sonra alınan yolu hesaba katmamış olursun.",
};

export const parabolicWaterSupplement = {
  title: parabolicWaterTitle,
  figureTitle: parabolicWaterTitle,
  appendSection: true as const,
  paragraphs: [
    "Suya yukarıdan bak. Düz dalga cephesi soldan geliyor. İlerleme çizgileri cepheye dik. Parabolik engelin her noktasında yüzeyin doğrultusu değişir. Bu yüzden yansıma yönleri de değişir.",
    "Modelde gelen yollar parabolün simetri eksenine paralel. Engel ideal, su derinliği sabit. Yansıyan yollar F odağında buluşur. Odak uzaklığını değiştirip üç okla bu ortak noktayı izle.",
    "Dalga cephesi aynı evredeki noktaları birleştirir. Şekildeki her ok, cephenin bir noktasından izlenen yolu gösterir. Uca yakın dalga kırınımı ve gerçek leğenin sınırları bu ideal yol çizimine dahil edilmez.",
  ],
  summary: "Eksene paralel gelen yollar ideal parabolde yansıyıp odağa yönelir. Engele kadar ve engelden odağa kadar olan yolu birlikte karşılaştır.",
  examples: [parabolicWaterExample],
};
