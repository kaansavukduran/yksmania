import { populationIndex, populationSeries, populationSeriesTitle } from "./populationSeries";
import type { WorkedExample } from "./guides/types";

const whole = new Intl.NumberFormat("tr-TR");
const decimal = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
const first = populationSeries[0];
const last = populationSeries[populationSeries.length - 1];
const turkeyChange = whole.format(last.turkey - first.turkey);
const worldChange = whole.format(last.world - first.world);
const turkeyIndex = populationIndex(last.turkey, "turkey");
const worldIndex = populationIndex(last.world, "world");

const example: WorkedExample = {
  title: "Aynı yılda toplamı ve göreli artışı karşılaştır",
  prompt: `Dünya nüfusu ${first.year}’da ${whole.format(first.world)}, ${last.year}’te ${whole.format(last.world)}. Türkiye nüfusu aynı yıllarda ${whole.format(first.turkey)} ve ${whole.format(last.turkey)}. İki seride kaç kişi artış var? ${first.year}=100 ortak endeksi ne gösterir?`,
  strategy: "Kişi artışı için son değerden ilk değeri çıkar. Her yeri kendi başlangıcına bölerek ortak endekse geçir.",
  steps: [
    { label: "Kişi farkını bul", expression: `Türkiye +${turkeyChange}, dünya +${worldChange}`, explanation: "İki fark da kendi serisinin 1990 ve 2024 yıl ortası tahminlerini kullanır.", figureTitle: populationSeriesTitle },
    { label: "Ortak ölçüye geçir", expression: "2024 nüfusu ÷ 1990 nüfusu × 100", explanation: `Türkiye endeksi yaklaşık ${decimal.format(turkeyIndex)}. Dünya yaklaşık ${decimal.format(worldIndex)}. Her serinin 1990 değeri 100’e karşılık gelir.` },
    { label: "Sonucu yorumla", explanation: `Dünya nüfusu kişi olarak çok daha fazla arttı. Başlangıca göre iki artış yaklaşık %${decimal.format(turkeyIndex - 100)} ve %${decimal.format(worldIndex - 100)}. Bu iki değer ${last.year - first.year} yılın toplam göreli artışıdır.` },
  ],
  answer: `Kişi farkı Türkiye’de ${turkeyChange}, dünyada ${worldChange}. Başlangıca oranla artış birbirine yakın.`,
  check: "2024 endeksinden 100 çıkarınca başlangıca göre yüzde artış elde edilir.",
  pitfall: "%52,67’yi bir yıllık artış diye okumak veya milyon ve milyar eksenlerini aynı birim saymak.",
};

export const populationSeriesSupplement = {
  title: populationSeriesTitle,
  figureTitle: populationSeriesTitle,
  appendSection: true as const,
  paragraphs: [
    "Bu veriler Dünya Bankası Dünya Kalkınma Göstergeleri’nin 11 Kasım 2026 güncellemesindeki yıl ortası nüfus tahminleridir. İki seri aynı 1990–2024 döneminden. Türkiye eksenini milyon, dünya eksenini milyar kişiyle oku.",
    "Ortak endekste her serinin 1990 tahmini 100 kabul edilir. Seçilen yılın değeri kendi 1990 değerine bölünür ve 100 ile çarpılır. Böylece nüfusları çok farklı büyüklüklerdeki iki yerin başlangıca göre nasıl değiştiği karşılaştırılır.",
    "Toplam artışın hangi yıllarda hızlandığını görmek için eşit uzunlukta aralıkları karşılaştır. Yalnız toplam serilerinden doğum, ölüm veya göçün payı ayrı hesaplanamaz. Bu grafik geçmiş tahminleri gösterir. J ve S eğrileri ise büyümeyi açıklamak için kurulan modellerdir.",
  ],
  summary: "Kişi sayısı ve başlangıca göre endeks iki ayrı soruya cevap verir. Dünya ve Türkiye’nin ölçekleri ayrıdır. 1990=100 endeksi başlangıçtan bugüne göreli değişimi gösterir.",
  table: {
    layout: "table" as const,
    headers: ["Yıl", "Türkiye (kişi)", "Dünya (kişi)", "Türkiye endeks", "Dünya endeks"],
    rows: populationSeries.filter(({ year }) => [1990, 2000, 2010, 2020, 2024].includes(year)).map(({ year, turkey, world }) => [
      String(year), whole.format(turkey), whole.format(world),
      decimal.format(populationIndex(turkey, "turkey")), decimal.format(populationIndex(world, "world")),
    ]),
  },
  examples: [example],
};
