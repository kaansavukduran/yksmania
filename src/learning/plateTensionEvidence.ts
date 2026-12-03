import type { WorkedExample } from "./guides/types";

export const plateTensionTitle = "İp, yatay elektrik kuvvetini ve ağırlığı dengeler";

export function plateTensionAt(weightToElectric: number) {
  // Force units are Fₑ. The string points up and left from the charged bead.
  const tension = Math.hypot(1, weightToElectric);
  return {
    weight: weightToElectric,
    tension,
    angleFromVertical: Math.atan2(1, weightToElectric) * 180 / Math.PI,
    tensionX: -1,
    tensionY: weightToElectric,
  };
}

const plateTensionExample: WorkedExample = {
  title: "Yatay alanda boncuğu tutan ipin açısı",
  prompt: "Bir +2 μC boncuk 5.000 N/C sağa yönlü düzgün alanda duruyor. Boncuğun kütlesi 1,0 g ve g = 10 m/s². Yalnız ip, elektrik kuvveti ve ağırlık etki ediyor. İp düşeyle kaç derece yapar ve gerilmesi nedir?",
  strategy: "İpin yatay bileşeni elektrik kuvvetini, düşey bileşeni ağırlığı dengeler.",
  steps: [
    { label: "İki dış kuvvet", expression: "Fₑ = qE = 0,010 N, mg = 0,010 N", explanation: "Elektrik kuvveti sağa, ağırlık aşağıdır. Gramı kilograma çevir." },
    { label: "Bileşenler ve açı", expression: "Tₓ = −0,010 N, Tᵧ = +0,010 N, tan θ = 1", explanation: "Açı düşeyden ölçülür. Yatay bileşenin büyüklüğünü düşey bileşene böl.", figureTitle: plateTensionTitle },
    { label: "Gerilme", expression: "T = √(0,010² + 0,010²) ≈ 0,0141 N", explanation: "Birbirine dik bileşenleri Pisagor bağıntısıyla birleştir." },
  ],
  answer: "45° ve yaklaşık 0,0141 N.",
  check: "Gerilmenin iki bileşeni de 0,010 N büyüklüğündedir. Her eksende net kuvvet sıfır olur.",
  pitfall: "Gerilmeyi iki kuvvet büyüklüğünün toplamı sanmak.",
};

export const plateTensionSupplement = {
  title: plateTensionTitle,
  figureTitle: plateTensionTitle,
  appendSection: true as const,
  paragraphs: [
    "Pozitif boncuk sağa yönlü düzgün elektrik alanında bir iple tutulur. Elektrik kuvveti sağa, ağırlık aşağıdır. İp yalnız doğrultusu boyunca çekebilir. Dengedeki ipin boncuğa uyguladığı gerilmenin yatay bileşeni sola, düşey bileşeni yukarıdır.",
    "Ağırlık hesaba katıldığında tan θ = Fₑ/mg, T = √(Fₑ² + (mg)²) olur. Burada θ, ipin düşeyle yaptığı açıdır. Ağırlık ihmal edildiğinde ip yataydır ve T = Fₑ. Bu son durumda tanjant oranına sıfır payda koymak yerine iki kuvvetin aynı doğru üzerinde olduğunu kullan.",
  ],
  summary: "İp doğrultusundaki gerilme, yatay elektrik kuvveti ile düşey ağırlığı birlikte dengeler. Ağırlık ihmal edilirse ip yatay kalır ve T = Fₑ olur.",
  examples: [plateTensionExample],
};
