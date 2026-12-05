import type { WorkedExample } from "./guides/types";

export const hydraulicSyringeTitle = "Şırınga ucu açıkken kaç mililitre çıkar?";
export const hydraulicBrakeTitle = "Fren sıvısı iki balataya nasıl kuvvet aktarır?";
export const hydraulicBrakeExampleTitle = "İki balataya gelen dik kuvveti bul";
export const syringeAreaCm2 = 2;
export const syringeInitialMl = 8;
export const brakeMasterAreaCm2 = 4;
export const brakePadAreaCm2 = 25;

export function syringeDisplacement(distanceCm: number) {
  const outgoingMl = syringeAreaCm2 * distanceCm;
  return { outgoingMl, remainingMl: syringeInitialMl - outgoingMl };
}

export function brakePressureTransfer(inputForce: number) {
  const pressurePa = inputForce / (brakeMasterAreaCm2 / 10000);
  return { pressureKPa: pressurePa / 1000, padForce: pressurePa * (brakePadAreaCm2 / 10000) };
}

const brakeExample: WorkedExample = {
  title: hydraulicBrakeExampleTitle,
  prompt: "İdeal bir disk frende ana pistonun alanı 4 cm². Bu pistona 200 N uygulanıyor. Diskin iki yanında alanı 25 cm² olan birer piston var. Hava katkısı dışındaki basınç artışı ve her balatanın diske dik kuvveti nedir?",
  strategy: "İlk pistondaki kuvveti alanına böl. Aynı basınç artışını iki çıkış pistonunun alanıyla ayrı ayrı çarp.",
  steps: [
    { label: "Ana piston", expression: "200 / 0,0004 = 500.000 Pa", explanation: "Dört santimetrekareyi 0,0004 m² olarak yaz. Ana piston, kapalı sıvıya 500 kPa basınç artışı aktarır." },
    { label: "İki balata", expression: "500.000 × 0,0025 = 1250 N", explanation: "Her çıkış pistonunda 25 cm² alan var. İki balata diske karşılıklı bastığından oklar zıt yönlü.", figureTitle: hydraulicBrakeTitle },
    { label: "Tekerleğin yavaşlaması", explanation: "Balatalar diske dik basar. Dönen diski yavaşlatan sürtünme ise disk yüzeyine paraleldir. Yavaşlama hesabı için sürtünme ve dönme bilgisi gerekir." },
  ],
  answer: "Basınç artışı 500 kPa. Her balata diske 1250 N dik kuvvet uygular.",
  check: "Çıkış alanı giriş alanının 6,25 katı, bu yüzden 200 × 6,25 = 1250 N.",
  pitfall: "1250 N diske dik kuvvet. Sürtünme kuvvetini doğrudan aynı sayı olarak alma.",
};

export const hydraulicApplicationSupplements = [
  {
    title: hydraulicSyringeTitle,
    figureTitle: hydraulicSyringeTitle,
    appendSection: true as const,
    paragraphs: [
      "Ucu açık ve hava kabarcığı olmayan bir şırıngada piston ilerledikçe içeride sıvıya ayrılan hacim azalır. Sıkışmayı ve kaçakları ihmal edersek kaybolan hacim uçtan çıkan sıvıya eşit.",
      "Piston 2 cm ilerler ve kesit 2 cm² ise 4 cm³, yani 4 mL sıvı çıkar. Ne kadar hızlı çıkacağını bu hacim hesabından tek başına bulamayız.",
    ],
    summary: "Açık uçta çıkan hacim = piston alanı × ilerleme. 1 cm³ = 1 mL.",
  },
  {
    title: hydraulicBrakeTitle,
    figureTitle: hydraulicBrakeTitle,
    appendSection: true as const,
    paragraphs: [
      "Fren pedalı ana pistona kuvvet aktarır. Havasız, kapalı sıvı hattında oluşan basınç artışı kaliperdeki pistonlara ulaşır. Kaliper, diskin iki yanındaki balataları taşıyan parçadır.",
      "Karşılıklı pistonlar balataları diske dik bastırır. Basınç artışı aynı olduğu için dik kuvveti her pistonun kendi alanıyla hesapla. Balata ile disk arasındaki sürtünme, disk yüzeyi boyunca dönmeye karşı etki eder.",
      "Çizimdeki sürgü doğrudan ana pistondaki kuvveti değiştirir. Pedal kaldıracı, gerçek fren geometrisi ve yavaşlama bu örneğin sayısal hesabına dahil değil.",
    ],
    summary: "Kapalı sıvıda ΔP = F giriş / A giriş. Her balatanın diske dik kuvveti = ΔP × kendi piston alanı.",
    examples: [brakeExample],
  },
];
