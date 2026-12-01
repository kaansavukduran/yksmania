import type { GuideSection, WorkedExample } from "./guides/types";
import type { P3 } from "./sectionFigures/solidKit";

export const cubeCornerTitle = "Üç küpün köşeleri arasındaki uzaklığı karşılaştır";
export const cubeCornerExampleTitle = "Küp düzeni değişince köşe uzaklığı ne olur?";
export const cubeArrangements = [
  { label: "Düz sıra", bases: [[0, 0], [1, 0], [2, 0]], p: [0, 0, 0], q: [3, 1, 1] },
  { label: "L biçimi", bases: [[0, 0], [1, 0], [0, 1]], p: [2, 0, 0], q: [0, 1, 2] },
] as const satisfies readonly { label: string; bases: readonly (readonly [number, number])[]; p: P3; q: P3 }[];

export function cubeCornerDistance(arrangement: number, side: number) {
  const model = cubeArrangements[arrangement] ?? cubeArrangements[0];
  const p: P3 = [side * model.p[0], side * model.p[1], side * model.p[2]];
  const q: P3 = [side * model.q[0], side * model.q[1], side * model.q[2]];
  const dx = Math.abs(q[0] - p[0]);
  const dy = Math.abs(q[1] - p[1]);
  const dz = Math.abs(q[2] - p[2]);
  return { model, p, q, dx, dy, dz, distanceSquared: dx ** 2 + dy ** 2 + dz ** 2 };
}

export const cubeCornerTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Ayrıtı 2 birim olan küpler", "Yatay · düşey · derinlik", "P ile Q arası"],
  rows: [["Düz sıra", "6 · 2 · 2 birim", "√44 birim"], ["L biçimi", "4 · 2 · 4 birim", "6 birim"]],
};

export const cubeCornerExample: WorkedExample = {
  title: cubeCornerExampleTitle,
  prompt: "Ayrıt uzunluğu 2 birim olan üç eş küp bir sıraya diziliyor. Çizimdeki P ve Q arasında yatay, düşey ve derinlik farkları 6, 2 ve 2 birim. Küpler L biçiminde birleştirildiğinde yeni seçili köşe çifti için farklar 4, 2 ve 4 birim. İki uzaklığı karşılaştır.",
  strategy: "Köşeler arasında düz çizgi çek. Birbirine dik üç farkın karelerini topla.",
  steps: [
    { label: "Dik iki farkı birleştir", explanation: "Yatay fark ile derinlik farkı, tabanda dik üçgen oluşturur. Önce tabandaki uzaklığın karesini bul.", figureTitle: cubeCornerTitle },
    { label: "Düşey farkı ekle", explanation: "Düşey fark ikinci bir dik üçgen kurar. Bu yüzden köşe uzaklığının karesine düşey farkın karesi de eklenir.",
      expression: "Düz sıra: 6² + 2² + 2² = 44" },
    { label: "Öteki köşe çiftini karşılaştır", explanation: "L biçimindeki seçili köşeler için aynı kural geçerli. Karekökten sonra 6 birim bulunur.",
      expression: "L biçimi: √(4² + 2² + 4²) = √36 = 6" },
  ],
  answer: "Düz sıra için √44 birim, L biçimindeki seçili köşeler için 6 birim. Bu çiftlerde düz sıradaki uzaklık daha büyük.",
  check: "Küp ayrıtını iki katına çıkar. Üç koordinat farkı ve köşe uzaklığı da iki katına çıkar.",
  pitfall: "Kenar boyunca yürüdüğün toplamı kullanma. Sorulan, iki köşe arasındaki düz çizgidir.",
};
