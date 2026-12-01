import { soundDoppler023 } from "./forge023Physics";
import type { GuideSection, WorkedExample } from "./guides/types";

export const dopplerSectionTitle = "Kaynak frekansı ile duyulan frekans";
export const dopplerObservationTitle = "Kimin hareketi sesin perdesini değiştiriyor?";
export const dopplerExampleTitle = "Zil ve gözlemci yer değiştirince ne duyulur?";
export const dopplerExtraScope = "Ek pratik. Doppler ile ilgili sayısal hesaplar 2026 TTKB kapsamının dışındadır.";
export const dopplerNumericalExamples = [
  "Kaynak hareketiyle tepe aralığı",
  "Alıcı hareketiyle karşılaşma",
  "Uzaklaşan iki hareketin işaretleri",
  "Yaklaşan ışık kaynağı",
  "Aynı çizginin oranını okumak",
];
export const dopplerMotions = [
  { label: "Kaynak yaklaşıyor", sourceMoving: true, direction: 1 },
  { label: "Kaynak uzaklaşıyor", sourceMoving: true, direction: -1 },
  { label: "Gözlemci yaklaşıyor", sourceMoving: false, direction: -1 },
  { label: "Gözlemci uzaklaşıyor", sourceMoving: false, direction: 1 },
] as const;

export function dopplerObservation(motion: typeof dopplerMotions[number], level: number) {
  const movement = level * 34 * motion.direction;
  return soundDoppler023(680, 340, motion.sourceMoving ? movement : 0, motion.sourceMoving ? 0 : movement);
}

export const dopplerObservationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Yaklaşırken hareket eden", "Havadaki cephe aralığı", "Duyulan ses"],
  rows: [
    ["Kaynak", "Gözlemcinin olduğu yönde azalır", "Tizleşir"],
    ["Gözlemci", "Aynı kalır", "Tizleşir"],
  ],
};

export const dopplerObservationExample: WorkedExample = {
  title: dopplerExampleTitle,
  prompt: "İlk deneyde çalan zil durgun gözlemciye doğru taşınıyor. İkinci deneyde zil duruyor ve gözlemci zile doğru yürüyor. İki durumda neler ortak, neler farklı?",
  strategy: "Hangi varlığın hareket ettiğini işaretle. Havadaki cephe aralığını ve gözlemcinin karşılaşma sıklığını ayrı karşılaştır.",
  steps: [
    { label: "Hareketli kaynağı incele", explanation: "Zil ilerledikçe yeni cepheler ileri konumlardan yayılır. Gözlemciye dönük tarafta cepheler birbirine yaklaşır.", figureTitle: dopplerObservationTitle },
    { label: "Hareketli gözlemciyi incele", explanation: "Zil sabitse havadaki cephe aralığı aynı kalır. Yaklaşan gözlemci, cephelerle daha sık karşılaşır." },
    { label: "Duyulan sesi karşılaştır", explanation: "İki deneyde de ses tizleşir. Uzaklaşmayı seçersen gözlemci daha az cepheyle karşılaşır ve ses kalınlaşır." },
  ],
  answer: "İki deneyde de yaklaşırken gözlenen frekans artar. Havadaki cephe aralığı yalnız kaynak hareket ettiğinde değişir.",
  check: "Modelde önce kaynağı, sonra gözlemciyi hareket ettir. Aynı işitsel yönün iki farklı nedenle ortaya çıktığını anlat.",
  pitfall: "Sesin tizleşmesi, zilin frekansının değiştiğini göstermez.",
};
