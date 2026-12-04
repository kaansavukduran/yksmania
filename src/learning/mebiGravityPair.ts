import type { WorkedExample } from "./guides/types";

export const gravityPairTitle = "Çekim kuvveti iki ayrı cisimde";
export const gravityPairSolutionTitle = "Uzaklık iki kat, çekim dörtte bir";
export const gravityMassA = 2;
export const gravityMassB = 6;
const gravitationalConstant = 6.67e-11;
export const gravityPairDistance = { label: "Merkezler arası uzaklık", min: 2, max: 5, step: .5, init: 2, unit: " m" };

export function gravityPairAt(distance: number) {
  const force = gravitationalConstant * gravityMassA * gravityMassB / distance ** 2;
  return {
    force,
    relativeForce: (gravityPairDistance.min / distance) ** 2,
    accelerationA: force / gravityMassA,
    accelerationB: force / gravityMassB,
  };
}

const example: WorkedExample = {
  title: "Cisimler birbirinden iki kat uzağa taşınırsa",
  prompt: "2 kg ve 6 kg cisimlerin merkezleri önce 2 m uzakta. Aynı cisimlerin merkezleri 4 m uzağa alınırsa kuvvetler ve ivme oranı nasıl değişir? Diğer kuvvetleri yok say.",
  strategy: "İlk ve son çekim için kütle çarpımı aynıdır. Uzaklığın karesini oranla, sonra her cismin kendi kütlesine böl.",
  steps: [
    { label: "İki kuvveti ayır", expression: "|F(B → A)| = |F(A → B)|", explanation: "Her kuvvet öteki cismin merkezine doğru etkir. İki kuvvet farklı cisimlerde bulunur." },
    { label: "Uzaklık oranının karesini al", expression: "F(4 m) / F(2 m) = (2/4)² = 1/4", explanation: "Her iki çekim oku da ilk uzunluğunun dörtte birine iner.", figureTitle: gravityPairSolutionTitle },
    { label: "İvmeleri kütleye böl", expression: "a(A) / a(B) = (F/2) / (F/6) = 3", explanation: "Küçük kütle üç kat büyük ivme kazanır. İki ivme de ilk değerinin dörtte birine düşer." },
  ],
  answer: "Kuvvetlerin ve ivmelerin büyüklüğü dörtte bire düşer. A’nın ivmesi, B’nin ivmesinin üç katı kalır.",
  check: "İki cisim birbirini eşit kuvvetle çeker. Kütleler farklı olduğundan ivmelerin eşit olması gerekmez.",
  pitfall: "Cisimler arasındaki yüzey boşluğunu merkezler arası uzaklık saymak veya kuvveti uzaklığa doğrusal bölmek.",
};

export const gravityPairSupplement = {
  title: gravityPairTitle,
  figureTitle: gravityPairTitle,
  paragraphs: [
    "A ve B kütleli iki noktasal cisim birbirine çekme kuvveti uygular. Dışarıdan bakılan küresel ve küresel simetrik cisimlerde de merkezde toplanmış kütle modeli kullanılabilir.",
    "Kuvvetin büyüklüğü F = G × m(A) × m(B) / d². Burada d merkezler arası uzaklık, G yaklaşık 6,67 × 10⁻¹¹ N·m²/kg². Cisimler aynı kalırken uzaklık iki katına çıkarsa çekim dörtte bire iner.",
    "A üzerindeki kuvvetin kaynağı B, B üzerindeki kuvvetin kaynağı A’dır. Eşit ve zıt bu kuvvetleri tek bir cismin denkleminin içine birlikte koyma.",
  ],
  summary: "Aynı kütleler için F uzaklığın karesiyle ters orantılı. Eşit kuvvetler ayrı cisimlere etki eder.",
  examples: [example],
  appendSection: true as const,
};
