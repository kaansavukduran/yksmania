import type { GuideSection } from "./guides/types";

export const circulationBranchesTitle =
  "Kalpten akciğere ve vücut bölgelerine giden yollar";
export const heartRateRegulationTitle =
  "Kalbin hızını sinir ve hormonlar nasıl değiştirir?";

const rateTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: [
    "Düzenleyici yol",
    "Kalbe ulaşan sinyal",
    "Dinlenim modelindeki etki",
  ],
  rows: [
    [
      "Parasempatik sinir",
      "Vagustan salınan asetilkolin",
      "SA düğümünde atım hızı genellikle azalır.",
    ],
    [
      "Sempatik sinir",
      "Sinir uçlarından salınan noradrenalin",
      "Atım hızı ve kasılma gücü artabilir.",
    ],
    [
      "Dolaşımla gelen sinyal",
      "Örneğin adrenalinden gelen hormonal etki",
      "Bağlama bağlı olarak kalp hızı artabilir.",
    ],
  ],
};

export const wholeCirculationSupplements = [
  {
    title: "Ritmin başlangıcı ve iletim sırası",
    figureTitle: "Ritmin başlangıcı ve iletim sırası",
    paragraphs: [],
  },
  {
    title: heartRateRegulationTitle,
    table: rateTable,
    appendSection: true as const,
    paragraphs: [
      "Normal ritim SA düğümünde başlar. Uyarı kulakçıklara yayılır, AV düğümde kısa bir gecikmeden sonra His demeti, dallar ve Purkinje ağı üzerinden karıncıklara dağılır. Gecikme karıncıklar kasılmadan önce doluma zaman tanır.",
      "Vagusun kalp dokusunda kullandığı asetilkolin bir nörotransmitterdir. Sinirler ve hormonlar kalpte kendiliğinden oluşabilen ritmin hızını düzenler. Yola ve etkisine bakmak, bütün sinyalleri hormon adıyla anmaktan daha açıklayıcıdır.",
    ],
    summary:
      "SA → kulakçıklar → AV → His ve dalları → Purkinje. Sinirler ve hormonlar hızı değiştirebilir.",
  },
  {
    title: circulationBranchesTitle,
    figureTitle: circulationBranchesTitle,
    appendSection: true as const,
    paragraphs: [
      "Küçük dolaşım sağ karıncıkta başlar. Akciğer kılcallarında gaz alışverişi olur ve kan akciğer toplardamarıyla sol kulakçığa döner. Büyük dolaşım sol karıncıktan aortla başlar. Baş, karın, böbrek ve bacaklardaki kılcal ağlar ayrı kollardır.",
      "Bağırsaktan gelen kanın önemli bölümü kapı toplardamarıyla önce karaciğere gider. Üst ve alt ana toplardamarlar dokulardan gelen kanı sağ kulakçığa döndürür. Damarın atardamar ya da toplardamar adı, taşıdığı kanın oksijen miktarından önce kalbe göre yönünü belirtir.",
    ],
    summary:
      "Sağ karıncık akciğerlere, sol karıncık vücuda kan gönderir. Bağırsak kanı karaciğere özel bir kapı damarından ulaşır.",
  },
];
