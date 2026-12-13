import type { WorkedExample } from "./guides/types";

export const rainChartTitle = "Yağmur suyunu tablodan grafiğe taşı";
export const rainLevels = [20, 35, 25, 10] as const;
export const rainStart = { index: 2, steps: 3, read: false };

export function rainReading({ index, steps, read }: typeof rainStart) {
  if (!Number.isInteger(index) || index < 0 || index >= rainLevels.length ||
    !Number.isInteger(steps) || steps < 0 || steps > 8) throw new RangeError("Ölçek dışında.");
  const day = (index + 1) * 2;
  const guess = steps * 5;
  const actual = rainLevels[index];
  const bars = rainLevels.map((amount, i) => !read && i === index ? guess : amount);
  const cells = rainLevels.map((amount, i) => read && i === index ? guess : amount);
  const delta = actual / 5 - steps;
  const feedback = delta === 0
    ? "Doğru. " + day + ". günde " + steps + " düşey aralık " + actual + " L gösterir."
    : "Tahminin " + (delta > 0 ? "düşük." : "yüksek.") + " 0 ile 10 L arasındaki iki küçük aralığı say. Her biri 5 L.";
  return { day, guess, actual, bars, cells, feedback };
}

const rainExample: WorkedExample = {
  title: "İki sulama günü",
  prompt: "Okul bahçesinde 4. gün 35 L, 6. gün 25 L yağmur suyu kullanıldı. Grafikte 10 L iki küçük aralık kaplıyor. Sütunlar arasında kaç küçük aralık fark var?",
  strategy: "Aynı tabandan başlayarak önce her sütunun yüksekliğini küçük aralık cinsinden bul.",
  steps: [
    { label: "Ölçeği oku", expression: "10 ÷ 2 = 5 L", explanation: "Komşu çizgiler arasındaki yükseklik 5 litreye karşılık gelir." },
    { label: "Sütunları kur", expression: "35 ÷ 5 = 7 ve 25 ÷ 5 = 5", explanation: "4. günün sütunu yedi, 6. günün sütunu beş küçük aralık yüksekliğinde." },
    { label: "Farkı bul", expression: "7 − 5 = 2", explanation: "6. günün sütunu iki küçük aralık daha kısa." },
  ],
  answer: "İki küçük aralık fark var.",
  check: "35 − 25 = 10 L. İki aralık da 2 × 5 = 10 L eder.",
  pitfall: "Yatayda geçen iki günü düşeyde iki litre sanmak. Her eksenin birimi ayrı.",
};

export const rainChartSupplement = {
  title: rainChartTitle, figureTitle: rainChartTitle, appendSection: true as const, examples: [rainExample],
  paragraphs: [
    "Okulda yağmur suyunu biriktirip bahçeyi suluyoruz. Tabloda yalnız ölçüm yaptığımız günler var. Her satır o gün kullandığımız suyu gösterir.",
    "Tablodan bir gün seç. Yatay eksende o günü bul. Düşey eksende 0 ile 10 litre arasında iki küçük aralık var. Her biri 5 litre. Seçtiğin günün sütununu sıfırdan başlayarak yükselt.",
  ],
  summary: "Yatayda bir aralık 2 gün, düşeyde küçük bir aralık 5 L. Altıncı gün için üçüncü sütuna bak. Beş küçük aralık yukarı çıkınca 5 × 5 = 25 L bulursun.",
};
