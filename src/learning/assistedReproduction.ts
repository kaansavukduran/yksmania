import type { GuideSection } from "./guides/types";

export const assistedReproductionTitle = "IVF ve ICSI’nin ayrıldığı basamak";
export const assistedReproductionLessonTitle = "IVF hangi basamağı başka ortamda gerçekleştirir?";
export const hivCareTitle = "HIV enfeksiyonu ve AIDS arasındaki ilişki";

export const assistedReproductionStages = [
  {
    name: "Gametin hazırlanması",
    detail: "Uygun oositler ve sperm örneği hazırlanır. Oositin geliştiği yer yumurtalıktır.",
  },
  {
    name: "İki döllenme yöntemi",
    detail: "Klasik IVF’de oosit ve spermler laboratuvar kabında bir araya gelir. ICSI’de tek bir sperm oosit içine verilir. ICSI, IVF sürecinde kullanılabilen bir döllenme yöntemidir.",
  },
  {
    name: "İlk bölünmeler",
    detail: "Döllenme gerçekleşirse erken gelişim izlenir. Aktarım için bütün embriyolarda zorunlu olan tek bir hücre sayısı yoktur.",
  },
  {
    name: "Aktarım veya saklama",
    detail: "Uygun bir embriyo rahme aktarılabilir veya ileride kullanılmak üzere dondurulabilir. Aktarım embriyonun dokuya kesin yerleştiğini göstermez.",
  },
] as const;

const placeComparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Basamak", "Doğal döllenme", "Klasik IVF", "ICSI kullanılan IVF"],
  rows: [
    ["Oosit gelişimi", "Yumurtalık", "Yumurtalık", "Yumurtalık"],
    ["Döllenme basamağı", "Çoğunlukla tüpün geniş bölümü", "Oosit ve spermler laboratuvar kabında karşılaşır.", "Tek sperm oosit içine verilir."],
    ["İlk bölünmeler", "Erken embriyo tüpte ilerler.", "Erken embriyo laboratuvarda izlenir.", "Erken embriyo laboratuvarda izlenir."],
    ["Yerleşme", "Rahim iç tabakasında gerçekleşebilir.", "Aktarım sonrası rahim iç tabakasında gerçekleşebilir.", "Aktarım sonrası rahim iç tabakasında gerçekleşebilir."],
  ],
};

export const assistedReproductionSupplement = {
  title: assistedReproductionLessonTitle,
  figureTitle: assistedReproductionLessonTitle,
  table: placeComparison,
  paragraphs: [
    "İki laboratuvar yolu yalnız döllenme basamağında farklı gösterilir. Oositin geliştiği yer, embriyonun ilk bölünmeleri ve olası yerleşme, kendi adımlarında karşılaştırılır.",
  ],
  summary: "Klasik IVF’de gametler aynı kapta karşılaşır. ICSI’de tek sperm oosit içine verilir. İki yöntemde de rahme aktarılma ve yerleşme ayrı olaylardır.",
  workedStep: { title: "Laboratuvar basamağı rahmi gereksiz kılar mı?", index: 1 },
};

export const embryonicAssistedReproductionSupplement = {
  title: assistedReproductionTitle,
  figureTitle: assistedReproductionTitle,
  table: placeComparison,
  appendSection: true as const,
  paragraphs: [
    "Oosit ve spermin nasıl bir araya getirildiğini değiştirmek, sonraki embriyo gelişimini ve yerleşmeyi birbirine eşitlemez. İki yolu aynı dört adımda karşılaştır.",
  ],
  summary: assistedReproductionSupplement.summary,
};

export const hivCareSupplement = {
  title: "Doku sağlığı, enfeksiyon ve koruyucu ortam",
  figureTitle: hivCareTitle,
  paragraphs: [
    "HIV enfeksiyon etkenidir. AIDS, HIV enfeksiyonunun ilerlemesiyle ortaya çıkabilen bir klinik tablodur. Tanı ve etkili tedavi, hastalığın ilerleme riskini azaltır. El sıkışma veya aynı sofrada yemek HIV bulaş yolu değildir.",
  ],
  summary: "HIV enfeksiyonu ve AIDS aynı kavram değildir. Doğru bilgi, tanı ve tedavi hem sağlık hem de damgalamayı azaltmak için önemlidir.",
};
