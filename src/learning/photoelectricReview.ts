import type { WorkedExample } from "./guides/types";

const twoMetalExample: WorkedExample = {
  title: "Aynı ışıkta iki metalin elektron enerjisini karşılaştır",
  prompt: "İş fonksiyonları 2,0 eV ve 3,0 eV olan metallere 8 × 10¹⁴ Hz frekanslı ışık düşüyor. Yaklaşık h = 4,14 × 10⁻¹⁵ eV·s. Hangi metalden çıkan en hızlı elektron daha enerjilidir?",
  strategy: "Aynı foton enerjisinden iki metalin elektron koparma enerjisini ayrı ayrı çıkar.",
  steps: [
    {
      label: "Foton enerjisini bul",
      explanation: "E = hf = 4,14 × 10⁻¹⁵ × 8 × 10¹⁴ ≈ 3,31 eV. Bu değer iki eşiği de aşar.",
      figureTitle: "Kmax-f grafiği",
    },
    {
      label: "Kalan enerjileri karşılaştır",
      explanation: "2,0 eV metal için Kmax ≈ 1,31 eV. 3,0 eV metal için Kmax ≈ 0,31 eV.",
    },
    {
      label: "Kesme gerilimini yorumla",
      explanation: "Kmax = eVs olduğundan kesme geriliminin büyüklükleri yaklaşık 1,31 V ve 0,31 V olur.",
    },
  ],
  answer: "İş fonksiyonu 2,0 eV olan metalin en hızlı elektronu daha enerjilidir.",
  check: "Aynı frekansta iki enerji arasındaki fark 1,0 eV, iş fonksiyonları arasındaki farkla eşleşir.",
  pitfall: "Akımın yüksekliğiyle tek bir elektronun en büyük enerjisini birbirine karıştırma.",
};

export const photoelectricReview = [
  {
    title: "Kmax-f grafiği",
    figureTitle: "Kmax-f grafiği",
    paragraphs: [],
    summary: "Frekans eksenini kesen nokta metalin eşik frekansıdır. İki metalin eğimi h, eşikleri farklıdır.",
    examples: [twoMetalExample],
  },
  {
    title: "Akım-gerilim verisini yorumla",
    figureTitle: "Akım-gerilim verisini yorumla",
    paragraphs: [],
    summary: "Kesme geriliminin büyüklüğü en hızlı elektronun enerjisini, doyma akımı saniyede toplanan elektron sayısını gösterir.",
  },
  {
    title: "Yavaşlatma ve kesme",
    figureTitle: "Yavaşlatma ve kesme",
    paragraphs: [],
    summary: "Işık metalden elektron koparabilir. Ters gerilim elektronların anoda ulaşmasını engellerse akım durur.",
  },
];
