import type { WorkedExample } from "./guides/types";

// USGS PAGER us6000jllz, city estimates published 14 April 2023.
export const pazarcikMagnitude = 7.8;
export const seismicIntensityTitle = "Bir deprem, üç yerel şiddet";
export const seismicIntensityExampleTitle = "Aynı deprem Adana ve Antakya’da nasıl sınıflandırıldı?";

export const seismicIntensityLevels = [
  { value: 6, numeral: "VI", reading: "Güçlü" },
  { value: 7, numeral: "VII", reading: "Çok güçlü" },
  { value: 8, numeral: "VIII", reading: "Şiddetli" },
  { value: 9, numeral: "IX", reading: "Çok şiddetli" },
] as const;

export const pazarcikCityEstimates = [
  { city: "Adana", mmi: 5.8578501501 },
  { city: "Gaziantep", mmi: 6.6748000116 },
  { city: "Antakya", mmi: 8.5037307072 },
] as const;

export const pazarcikCityLevels = pazarcikCityEstimates.map(({ city, mmi }) => ({
  city,
  // PAGER expresses the modeled local estimates as rounded MMI categories.
  level: seismicIntensityLevels[Math.round(mmi) - 6],
}));

export const seismicIntensityExample: WorkedExample = {
  title: seismicIntensityExampleTitle,
  prompt: "USGS, 6 Şubat 2023 Pazarcık depreminin moment büyüklüğünü Mw 7,8 verdi. PAGER yerel sarsıntı tahmini Adana için VI, Antakya için IX. Bunlar iki ayrı deprem büyüklüğü müdür?",
  strategy: "Önce her işaretin neyi ölçtüğünü söyle. Sonra iki yerin şiddet sınıfını karşılaştır.",
  steps: [
    { label: "Büyüklüğü oku", explanation: "Mw 7,8 bu deprem kaynağı için USGS kataloğunda kullanılan değerdir. Şehir seçimi bu değeri değiştirmez." },
    { label: "Yerel şiddeti oku", explanation: "VI ve IX, aynı depremin iki yerdeki tahmini sarsıntı sınıflarıdır. IX, VI’dan yukarıda yer alır.", figureTitle: seismicIntensityTitle },
  ],
  answer: "PAGER, aynı deprem için Antakya’da Adana’dan daha yüksek yerel şiddet tahmin eder.",
  check: "Gaziantep tahmini VII, çizimde iki sınıfın arasında. Üçü için de katalogdaki kaynak Mw 7,8.",
  pitfall: "IX/VI işlemi sarsıntı, enerji veya hasar oranı vermez. Mercalli basamakları sırayı gösterir.",
};

export const seismicIntensitySupplement = {
  title: seismicIntensityTitle,
  figureTitle: seismicIntensityTitle,
  appendSection: true as const,
  paragraphs: [
    "Büyüklük depremin kaynağına ilişkin bir ölçüdür. Moment büyüklüğü Mw, kırılan fay yüzeyinin alanı, ortalama kayma ve kayaların rijitliğiyle ilişkili sismik momentten hesaplanır. Sismometre yer hareketini algılar. Kaydedilen iz sismogramdır.",
    "Richter adıyla bilinen yerel büyüklük Mₗ, düzeltilmiş sismogram genliğine dayanır. Aynı başvuru koşullarında bir basamak artış on kat genlik demektir. Büyük depremler için kullanılan moment büyüklüğü ayrı bir ölçektir.",
    "Yerel şiddet, belirli bir yerde sarsıntının ne kadar güçlü hissedildiğini ve etkilerini tanımlar. Uzaklık, odak derinliği, yerel zemin ve yapılar farklı yerlerde farklı sonuçlar doğurabilir. Şiddet sınıfları sırayı gösterir.",
    "Bu çizim 6 Şubat 2023 saat 04.17’deki Pazarcık depreminin USGS PAGER tahminlerini gösteriyor. Üç şehir için raporun sınıflarını karşılaştır. Bir mahalle ya da tek bir bina için doğrudan gözlem yerine bu değerleri kullanma.",
  ],
  table: {
    layout: "table" as const,
    headers: ["Yer", "Yaklaşık Mercalli şiddeti"],
    rows: pazarcikCityLevels.map(({ city, level }) => [city, `${level.numeral} · ${level.reading}`]),
  },
  summary: "Kaynağı Mw ile, belirli bir yerdeki etkiyi yerel şiddetle anlat. USGS PAGER aynı Pazarcık depremi için şehirlerde farklı Mercalli sınıfları tahmin eder.",
  examples: [seismicIntensityExample],
};
