import type { GuideSection, WorkedExample } from "./guides/types";

export const spectrumObservationTitle = "Engelmann gözleminde ışık bandını ve oksijen işaretini ayır";

export const observationBands = [
  { label: "Mavi-mor", count: 9 },
  { label: "Yeşil", count: 2 },
  { label: "Kırmızı", count: 9 },
] as const;

export const spectrumObservationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Gözlenen", "Kullanılabilecek çıkarım"],
  rows: [
    ["İpliksi algin farklı bölümlerine ayrı ışık bantları düşer.", "Her bandı kendi bölgesinde karşılaştır."],
    ["Oksijenli solunum yapan bakteriler bazı bölgelerde daha çok toplanır.", "Toplanma, bu düzenekte daha fazla oksijen bulunmasına dolaylı işarettir."],
    ["Mavi-mor ve kırmızı bölgelerde toplanma belirgin, yeşilde daha seyrektir.", "Bu örnekte mavi-mor ve kırmızı bölgelerde fotosentez etkinliği görece yüksektir."],
  ],
};

export const spectrumObservationExample: WorkedExample = {
  title: "Bakteri kümeleri hangi sonucu destekler?",
  prompt: "Bir gözlem şemasında mavi-mor ve kırmızı bantların düştüğü alg bölümlerinde daha çok, yeşil bantta daha az oksijenli solunum yapan bakteri görülüyor. Bu farktan hangi nitel sonuca ulaşılır?",
  strategy: "Doğrudan gözlenen bakterilerin dağılımını, dolaylı yorumlanan oksijen üretiminden ayır.",
  steps: [
    { label: "Aynı algde üç bölgeyi karşılaştır", explanation: "Bantlar ayrı bölgeleri aydınlatır. Kümeler mavi-mor ve kırmızı uçlarda daha belirgindir.", figureTitle: spectrumObservationTitle },
    { label: "Oksijenle ilişki kur", explanation: "Oksijenli solunum yapan bakterilerin daha sık bulunduğu yerlerde, bu gözlem koşullarında oksijen üretiminin daha yüksek olduğu yorumu desteklenir." },
  ],
  answer: "Bu örnekte mavi-mor ve kırmızı ışık bölgelerinde fotosentez etkinliği yeşil bölgeye göre daha yüksek görünür.",
  check: "Işığın dalga boylarını karşılaştırırken ışık şiddeti ve sıcaklık gibi diğer koşulların karşılaştırılabilir olup olmadığını kontrol et.",
  pitfall: "Gözlemdeki bakteri sayısını doğrudan birim zamandaki oksijen üretimi olarak kullanma.",
};
