import type { GuideSection } from "./guides/types";

export const sameDayCycleTitle = "Aynı günde yumurtalık ve rahim";

const cycleReadingTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek gün", "Yumurtalık", "Endometriyum", "Hormon işareti"],
  rows: [
    ["3", "Folikül gelişimi", "Kanama", "FSH erken dönemde folikülü destekler."],
    ["12", "Baskın folikül", "Çoğalma", "Folikülden salgılanan östrojen yükselir."],
    ["14", "Ovulasyon", "Çoğalma evresinin sonu", "LH’de keskin yükseliş görülür."],
    ["21", "Korpus luteum", "Salgı", "Progesteron luteal dönemde yüksektir."],
    ["28", "Korpus luteum geriler", "Salgı evresinin sonu", "Gebelik desteği yoksa östrojen ve progesteron düşer."],
  ],
};

export const menstrualCycleReadingSupplement = {
  title: sameDayCycleTitle,
  appendSection: true as const,
  table: cycleReadingTable,
  paragraphs: [
    "Örnek 28 günlük çizimde ilk gün kanamanın başladığı gündür. Gün işaretini yukarıdan aşağı oku. İlk iki sırada hormonların değişimi, sonraki iki sırada aynı anda yumurtalıkta ve rahimde gerçekleşen değişimler görünür.",
    "Üçüncü günde endometriyumun işlevsel tabakası dökülürken yumurtalıkta foliküller gelişebilir. Yirmi birinci günde korpus luteumun progesteron desteği, rahim iç tabakasının salgı işlevine katkı verir.",
    "Kesit, doku değişiminin yönünü gösterir. Kalınlığı milimetre cinsinden ölçmek veya her kişinin döngü günlerini bu grafikten belirlemek için kullanılamaz.",
  ],
  summary: "Önce günü bul. Sonra yumurtalığın evresini, rahmin evresini ve ilgili hormonun değişimini birlikte oku.",
};
