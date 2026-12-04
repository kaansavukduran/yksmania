import type { GuideSection } from "./guides/types";

export const agePyramidTitle = "Aynı ölçekte üç yaş piramidi";
export const ageGroups = ["0–14", "15–29", "30–44", "45–59", "60–74", "75+"] as const;
export const agePyramids = [
  { name: "Geniş taban", counts: [[153, 147], [125, 115], [102, 98], [72, 68], [41, 39], [17, 23]], note: "Genç yaş grubunun payı yüksektir. Bu görünüm, doğumların uzun süre yüksek seyrettiği bir nüfusta ortaya çıkabilir." },
  { name: "Dengeli taban", counts: [[90, 85], [90, 85], [87, 88], [87, 88], [77, 83], [58, 82]], note: "Genç ve orta yaş gruplarının toplamları birbirine yakındır. Bu görünüm yavaş büyüme veya dengeyle uyumlu olabilir." },
  { name: "Dar taban", counts: [[56, 54], [65, 65], [82, 78], [92, 98], [99, 111], [87, 113]], note: "Genç yaş grubunun payı ileri yaş gruplarına göre düşüktür. Uzun süre düşük doğum oranı böyle bir taban oluşturabilir." },
] as const;

export function youthShare(index: number) {
  const { counts } = agePyramids[index];
  const total = counts.reduce((sum, [men, women]) => sum + men + women, 0);
  const youth = counts[0][0] + counts[0][1];
  return { total, youth, percent: youth / total * 100 };
}

const table: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Model", "0–14 yaş", "Toplam", "0–14 yaş payı"],
  rows: agePyramids.map((model, index) => {
    const { total, youth, percent } = youthShare(index);
    return [model.name, `${youth} kişi`, `${total} kişi`, `%${percent.toLocaleString("tr-TR")}`];
  }),
};

export const agePyramidSupplement = {
  title: agePyramidTitle,
  figureTitle: agePyramidTitle,
  appendSection: true as const,
  table,
  paragraphs: [
    "Yaş piramidi bir nüfusun tek andaki yaş yapısını gösterir. Yaş grupları ortada, her grubun nüfusu sağa ve sola uzanan çubuklarda yer alır. Üç örnek 1.000 kişidir ve aynı eksenle çizilir. Tabanları karşılaştırırken yalnız 0–14 yaş satırını oku.",
    "Geniş taban, çok sayıda gencin eğitim ve ileride istihdam ihtiyacına işaret edebilir. Dar taban ve yaşlı grupların genişliği, sağlık hizmeti ve bakım ihtiyacının artabileceğini gösterir. Bu sonuçlar eğitim, sağlık ve iş olanakları gibi koşullara bağlıdır.",
    "Demografik geçişte doğum ve ölüm oranları zamanla değişir. Ölüm oranı önce düşüp doğum oranı daha sonra düşerse aradaki dönemde nüfus hızlı büyüyebilir. Tek piramit gelecekteki artışı kesinleştirmez. Doğum, ölüm ve göç bilgisiyle birlikte zaman içindeki piramitleri karşılaştır.",
  ],
  summary: "Piramit geçmiş ve güncel yaş dağılımına dair ipucu verir. Kesin büyüme yorumu için zaman ve akış verisi gerekir.",
};
