import type { GuideSection, WorkedExample } from "./guides/types";

type Point3 = [number, number, number];

const surfaces = ["X", "Y", "Z"] as const;
export const cornerGlassIndex = 1.5;
export const cornerIncidence = Math.acos(1 / Math.sqrt(3)) * 180 / Math.PI;
export const cornerCriticalAngle = Math.asin(1 / cornerGlassIndex) * 180 / Math.PI;

export function traceCornerReflector(x: number) {
  const entry: Point3 = [x, 0.3, 0.7 - x];
  const direction: Point3 = [-1, -1, -1];
  const hits = surfaces
    .map((surface, axis) => ({ surface, axis, time: entry[axis] }))
    .sort((a, b) => a.time - b.time)
    .map(({ surface, axis, time }) => {
      direction[axis] = 1;
      const point = entry.map(value => Math.abs(value - time)) as Point3;
      return { surface, point, direction: [...direction] as Point3 };
    });
  // After all three reflections, the ray again meets x + y + z = 1.
  const exit = entry.map(value => 2 / 3 - value) as Point3;
  return { entry, hits, exit, direction };
}

export const cornerReflectorTitle = "Reflektör ışığı kaynağa nasıl geri yollar?";
export const cornerReflectorSolutionTitle = "Üç dik yüzeyde yön değişimi";

export const cornerReflectorSection: GuideSection = {
  title: cornerReflectorTitle,
  figureTitle: cornerReflectorTitle,
  paragraphs: [
    "Bisikletin arkasındaki reflektör, far ışığının bir kısmını geldiği tarafa gönderir. Bir köşe prizmasında kutunun iç köşesi gibi birbirine dik üç yansıtıcı yüz bulunur.",
    "Bu örnekte ışık üçgen giriş yüzüne dik girer. İçeride X, Y ve Z yüzlerinin her birine, o yüzün normalinden ölçülen yaklaşık 54,7° ile ulaşır. Camdan havaya sınır açısı yaklaşık 41,8° olduğu için üçünde de tam yansıma gerçekleşir.",
    "Her yüz yalnız kendisine dik olan yön bileşenini ters çevirir. Üç bileşen de yön değiştirince çıkan ışın girişe paralel ve ters yönlü olur. Çıkış noktası ise giriş noktasından farklı olabilir. Sürgüyü hareket ettirip bunun çizimdeki karşılığını gör.",
  ],
};

export const cornerReflectorExample: WorkedExample = {
  title: "Reflektöre giren ışının dönüşü",
  prompt: "Bir ışının yön işaretleri (−, −, −). Işın birbirine dik X, Y ve Z yüzlerine sırasıyla birer kez çarpıyor. Çıkıştaki işaretler ve ışının girişe göre yönü nedir?",
  strategy: "Her yansımada yalnızca çarpılan yüzün normaline karşılık gelen işareti değiştir.",
  steps: [
    { label: "İlk iki temas", expression: "(−, −, −) → (+, −, −) → (+, +, −)", explanation: "X yüzü birinci, Y yüzü ikinci bileşeni ters çevirir." },
    { label: "Üçüncü temas", expression: "(+, +, −) → (+, +, +)", explanation: "Z yüzü son bileşeni de çevirir. Çıkış doğrultusu geliş doğrultusuna paraleldir, yönü tersine döner.", figureTitle: cornerReflectorSolutionTitle },
  ],
  answer: "(+, +, +). Işın geliş doğrultusuna paralel ve ters yönde çıkar.",
  check: "Giriş ve çıkış oklarının yönlerini karşılaştır. Oklar aynı doğrultuyu gösterebilirken iki ayrı hattan geçebilir.",
  pitfall: "Tek bir düz yüzün bütün yön bileşenlerini ters çevirdiğini sanmak.",
};
