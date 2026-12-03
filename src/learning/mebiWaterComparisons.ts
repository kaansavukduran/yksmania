import type { GuideSection } from "./guides/types";

export const waterConductivityTitle = "Su örneklerinde elektriksel iletkenlik";
export const brineThresholdTitle = "Saf su ile tuzlu suyun hâl eşikleri";
export const pureWaterPhaseEnergyTitle = "Saf suyun beş ısıtma bölgesi";

export const waterConductivityTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["MEBİ örnek etiketi", "Kaynak tablosu (µS/cm)", "Değer nasıl okunur?"],
  rows: [
    ["Saf su", "0,5", "Bu kaynak tablosundaki örnek değerdir. Her saf su örneği için sabit bir ölçüm değildir."],
    ["Damıtık su", "1", "EPA’nın damıtık su için verdiği yaklaşık 0,5–3 aralığındadır."],
    ["Yağmur veya kar suyu", "2–100", "Bu karşılaştırmadaki örnek aralık. Çözünmüş iyonlar, ortam ve sıcaklık sonucu etkiler."],
    ["Deniz suyu", "50.000", "Kaynak bir örneğin mertebesini gösterir. Tuzluluk ve sıcaklık değişebilir."],
  ],
};

export const brineThresholds = [
  { label: "Isıtma", phase: "Kaynama başlangıcı", reference: "100 °C", comparison: "Daha yüksek", saltNote: "Su buharlaşırken çözeltide kalan tuzun oranı artabilir. Saf suyun yatay bölgesi tuzlu suya aynen taşınmaz." },
  { label: "Soğutma", phase: "Donma başlangıcı", reference: "0 °C", comparison: "Daha düşük", saltNote: "Buz ayrıldıkça kalan tuzlu sıvının derişimi artabilir. Çizim ilk donma eşiğini gösterir." },
] as const;

export const brineThresholdTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Olay (1 atm)", "Saf su", "Uçucu olmayan tuz içeren su"],
  rows: brineThresholds.map(({ phase, reference, comparison }) => [phase, reference, comparison]),
};

export const pureWaterPhaseEnergyTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Bölge", "Sıcaklık", "Basit tanecik modeli", "Faz"],
  rows: [
    ["Buz ısınır", "Artar", "Ortalama kinetik enerji artar.", "Katı"],
    ["Buz erir", "Yaklaşık 0 °C’de sabit", "Enerji, tanecikler arasındaki düzeni değiştirir.", "Katı ve sıvı"],
    ["Sıvı su ısınır", "Artar", "Ortalama kinetik enerji artar.", "Sıvı"],
    ["Su kaynar", "Yaklaşık 100 °C’de sabit", "Enerji, taneciklerin gaz fazına geçmesine gider.", "Sıvı ve gaz"],
    ["Su buharı ısınır", "Artar", "Ortalama kinetik enerji artar.", "Gaz"],
  ],
};

export const pureWaterPhaseEnergySupplement = {
  title: pureWaterPhaseEnergyTitle,
  appendSection: true as const,
  paragraphs: ["100 g saf suyu 1 atm’de ısıtan grafikle beş bölgeyi sırayla oku. Eriyen buz ve kaynayan su tek madde içerir, bu sırada iki faz bulunur. Basit modelde yatay bölgelerde ortalama kinetik enerji sıcaklıkla birlikte sabit kalır. Enerji, tanecikler arasındaki düzene ve etkileşimlere gider."],
  summary: "Saf suyun sabit basınçtaki platosu, sıcaklığın yaklaşık sabit kaldığı iki fazlı bölgedir. Tek faz ısınırken sıcaklık artar.",
  table: pureWaterPhaseEnergyTable,
};
