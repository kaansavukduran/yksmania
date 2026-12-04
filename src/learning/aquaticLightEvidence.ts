import type { GuideSection } from "./guides/types";

export const aquaticLightTitle = "Su altında ışık derinlikle nasıl değişir?";

type WaterClarity = "clear" | "turbid";

const halfLightDepth = { clear: 5, turbid: 2.5 } as const;
const trPercent = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

function lightSample(depth: number, clarity: WaterClarity) {
  const percent = 100 * 2 ** (-depth / halfLightDepth[clarity]);
  return { depth, clarity, percent, label: `%${trPercent.format(percent)}` };
}

const surface = lightSample(0, "clear");
const shallow = lightSample(5, "clear");
const deep = lightSample(10, "clear");
const turbidDeep = lightSample(10, "turbid");

export const aquaticLightSteps = [
  {
    name: "Aynı su, üç derinlik",
    rows: [
      { ...surface, caption: "Yüzey · 0 m" },
      { ...shallow, caption: "Berrak su · 5 m" },
      { ...deep, caption: "Berrak su · 10 m" },
    ],
    explanation: `Örnek berrak suda derinlik 0, 5 ve 10 metre olduğunda yüzey ışığının sırasıyla ${surface.label}, ${shallow.label} ve ${deep.label} kadarı kalır.`,
  },
  {
    name: "Aynı derinlik, iki su",
    rows: [
      { ...deep, caption: "Berrak su · 10 m" },
      { ...turbidDeep, caption: "Bulanık su · 10 m" },
    ],
    explanation: `Yüzey ışığı eşit ve derinlik 10 m iken berrak suda ${deep.label}, bulanık suda ${turbidDeep.label} kalır. Bulanık sudaki ışık bu örnekte berrak sudakinin dörtte biridir.`,
  },
] as const;

const comparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Ortam ve derinlik", "Yüzey ışığının kalan kısmı"],
  rows: [...aquaticLightSteps[0].rows, aquaticLightSteps[1].rows[1]].map(sample => [sample.caption, sample.label]),
};

const communityFactors: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Neye bakıyoruz?", "Örnek gözlem"],
  rows: [
    ["Komünite", "Bir göletteki bitki, plankton, balık ve mikroorganizma popülasyonları."],
    ["Ekosistem", "Aynı canlıların ışık, su, sıcaklık ve besin döngüleriyle birlikte incelenmesi."],
    ["Habitat", "Bir kurbağanın yumurtladığı ve larvalarının geliştiği sığ gölet bölgesi."],
    ["Canlı etken", "Avcıların ve rakiplerin varlığı hangi türlerin yaygın olduğunu etkileyebilir."],
    ["Cansız etken", "Kıyıdan uzaklık, akış, derinlik veya bulanıklık değişince sucul yaşam koşulları da değişebilir."],
    ["Ölçek", "Kıta kuşağında iklim ve enlem, yerelde ışık, nem ve sıcaklık birlikte değerlendirilir."],
  ],
};

export const aquaticLightSupplements = [
  {
    title: "Komüniteyi sınırı ve koşullarıyla oku",
    appendSection: true as const,
    table: communityFactors,
    paragraphs: [
      "İki örnek alanın komüniteleri yan yana olabilir, sınırları kesişebilir veya biri daha geniş bir topluluğun içinde incelenebilir. Küçük bir göletteki organizmalarla bir su havzasındaki organizmaları karşılaştırırken alanı ve zaman aralığını belirt.",
      "Biyoçeşitliliği üç ölçekte düşün. Tür içindeki kalıtsal farklılıklar genetik çeşitlilik, alandaki türler ve dağılımları tür çeşitliliği, farklı yaşam sistemleri ise ekosistem çeşitliliği hakkında bilgi verir.",
    ],
    summary: "Önce alanı, zamanı ve incelenen grubu belirle. Sonra canlı etkileşimlerini ve fiziksel koşulları oku.",
  },
  {
    title: aquaticLightTitle,
    figureTitle: aquaticLightTitle,
    table: comparison,
    appendSection: true as const,
    paragraphs: [
      "Yüzeye gelen ışığı iki örnekte de %100 kabul et. Aynı suyun farklı derinliklerini karşılaştır, ardından 10 metrede suyun bulanıklığını değiştir. Çubuklar, tekdüze iki su kolonu için örnek ışık modelinin sonuçlarıdır.",
      "Işık azalınca ışığa bağımlı fotosentez sınırlanabilir. Tür zenginliğini söylemek için örnekleme gerekir. Oksijen, besin, sıcaklık ve topluluk ilişkileri de sonucu etkiler.",
    ],
    summary: "Derinlik ve bulanıklık ışığı birlikte etkiler. Çubuklardan tür sayısı çıkarılamaz.",
  },
];
