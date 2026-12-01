import type { GuideSection, WorkedExample } from "./guides/types";

export const resonanceObservationSection = "Frekans değişimini bir deney gibi kontrol et";
export const resonanceObservationTitle = "Rezonansta bobin ve sığacın etkisini karşılaştır";
export const resonanceObservationExampleTitle = "Akım frekansla neden önce büyür, sonra azalır?";
export const resonanceFrequencies = [0.5, 1, 2] as const;
export const resonancePositionLabels = ["Düşük frekans", "Rezonans", "Yüksek frekans"] as const;

export function resonanceObservation(position: number, extraLoss: boolean) {
  const normalizedFrequency = resonanceFrequencies[position] ?? resonanceFrequencies[0];
  const inductiveEffect = normalizedFrequency;
  const capacitiveEffect = 1 / normalizedFrequency;
  const resistance = extraLoss ? 2 : 1;
  const opposition = Math.hypot(resistance, inductiveEffect - capacitiveEffect);
  return {
    inductiveEffect, capacitiveEffect,
    relativeCurrent: 1 / opposition,
    balanced: inductiveEffect === capacitiveEffect,
  };
}

export const resonanceObservationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kavram", "Öğrencinin gördüğü ilişki"],
  rows: [
    ["İndüktans", "Bobinin akım değişimine karşı etkisini belirler."],
    ["Kapasitans", "Sığacın aynı gerilim farkında depoladığı yükü belirler."],
    ["Empedans", "Alternatif akıma karşı devrenin toplam etkisidir."],
    ["Rezonans", "Bu seri devrede bobin ve sığacın karşıt etkileri dengelenir. Ohmik direnç kalır."],
  ],
};

export const resonanceObservationExample: WorkedExample = {
  title: resonanceObservationExampleTitle,
  prompt: "Direnç, bobin ve sığaç aynı seri devrede. Girişin etkin gerilimi ve elemanlar sabit, frekans düşükten yükseğe değiştiriliyor. Akım hangi noktada en büyük? Sargının ohmik direnci artarsa ne değişir?",
  strategy: "Önce bobin ve sığaç etkilerini, sonra akımın büyüklüğünü karşılaştır.",
  steps: [
    { label: "Frekansı değiştir", explanation: "Düşük frekansta sığaç etkisi, yüksek frekansta bobin etkisi ağır basar. Arada bu etkilerin dengelendiği bir nokta vardır.", figureTitle: resonanceObservationTitle },
    { label: "Denge noktasını oku", explanation: "Bu seri devrede bobin ve sığacın frekanstan gelen karşıt etkileri dengelenince toplam empedans en küçük, akım en büyüktür. Ohmik direnç akımı sınırlamaya devam eder." },
    { label: "Ohmik kaybı artır", explanation: "Gerçek bobinde sargı, gerçek sığaçta iç direnç gibi kayıp kaynakları bulunabilir. Bu modelde ek ohmik direnç, aynı koşulda akımı küçültür." },
  ],
  answer: "Seri devrede akım rezonans noktasında en büyüktür. Ek ohmik direnç bu akımı azaltır.",
  check: "Önce rezonansı seç, sonra ek ohmik kayıplı duruma geç. Bobin ve sığaç etkileri dengede kalırken akım çubuğunun kısaldığını gör.",
  pitfall: "Rezonansta frekansa bağlı etkilerin dengelenmesi ohmik direnci ortadan kaldırmaz.",
};
