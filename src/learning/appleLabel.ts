import type { WorkedExample } from "./guides/types";

export const appleLabelTitle = "Elma dolgusunun etiketindeki üç kod ne işe yarar?";
export type LabelItem = "pectin" | "citric" | "ascorbic";
export type LabelPurpose = "gel" | "acidity" | "oxidation";
type LabelRow = {
  name: string; code: string; purpose: LabelPurpose; category: string; observation: string;
  with: number; without: number; conclusion: string;
};
export const appleItems: readonly LabelItem[] = ["pectin", "citric", "ascorbic"];
export const appleRows: Record<LabelItem, LabelRow> = {
  pectin: {
    name: "Pektin", code: "E 440", purpose: "gel", category: "Jelleştirici",
    observation: "Eşit miktarda dolgu aynı yatay yüzeye konuyor. Aynı süre sonunda yayılma çapları ölçülüyor.",
    with: 28, without: 46,
    conclusion: "Pektin, uygun şeker ve asit koşullarında jel yapısı oluşturur. Bu örnekte pektinli dolgu daha az yayılıyor.",
  },
  citric: {
    name: "Sitrik asit", code: "E 330", purpose: "acidity", category: "Asitlik düzenleyici",
    observation: "Aynı sıcaklıktaki iki dolgunun pH değeri ölçülüyor. Küçük pH değeri daha asidik örneği gösterir.",
    with: 3.2, without: 3.8,
    conclusion: "Sitrik asit eklenen örneğin pH değeri daha düşüktür. Etiketteki görevi ürünün asitliğini ayarlamaktır.",
  },
  ascorbic: {
    name: "Askorbik asit", code: "E 300", purpose: "oxidation", category: "Antioksidan",
    observation: "İki dolgu örneğinin yüzeyi eşit süre havayla temas ediyor. Sekizer gözlem bölgesinde belirgin esmerleşme görülen yerler sayılıyor.",
    with: 2, without: 6,
    conclusion: "Askorbik asit oksidatif renk değişimini geciktirebilir. Bu örnekte havayla temas eden yüzeyde daha az bölge esmerleşiyor.",
  },
};
export const applePurposes: Record<LabelPurpose, string> = {
  gel: "Jel yapısı oluşturmak", acidity: "Asitliği ayarlamak", oxidation: "Oksidatif esmerleşmeyi geciktirmek",
};
const decimal = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
export function sampleReading(item: LabelItem, present: boolean) {
  const value = present ? appleRows[item].with : appleRows[item].without;
  if (item === "citric") return `pH ${decimal.format(value)}`;
  if (item === "ascorbic") return `Esmerleşen bölge: ${value} / 8`;
  return `${value} mm yayılma çapı`;
}
export function labelFeedback(item: LabelItem, chosen: LabelPurpose) {
  const row = appleRows[item];
  if (row.purpose === chosen) return `${row.code} · ${row.category}. ${row.conclusion}`;
  const signal = { gel: "yayılma çapını", acidity: "pH değerini", oxidation: "esmerleşen bölge sayısını" };
  return `Seçtiğin işlevi incelemek için ${signal[chosen]} karşılaştırırsın. Bu kartta ${signal[row.purpose]} izle ve etiketteki bileşenin işlevini yeniden seç.`;
}

export const appleLabelExample: WorkedExample = {
  title: "Aynı elma dolgusunda iki asit",
  prompt: "Elma dolgusunun etiketinde hem E 330 hem E 300 var. Bir öğrenci iki maddenin adında da “asit” geçtiği için görevlerini aynı yazıyor. Örnek karşılaştırma kartları bu yorumu nasıl sınar?",
  strategy: "Kodun hangi bileşene ait olduğunu bul. Sonra o bileşen varken ve yokken hangi özelliğin ölçüldüğünü karşılaştır.",
  steps: [
    { label: "E 330 satırı", explanation: "Sitrik asit varken pH 3,2, o eklenmediğinde 3,8. Bu ürün etiketinde bildirilen işlev asitliği düzenlemektir." },
    { label: "E 300 satırı", explanation: "Eşit hava temasından sonra askorbik asitli örnekte sekiz bölgenin ikisinde, o eklenmeyen örnekte altısında esmerleşme var. Bu gözlem antioksidan işleviyle uyumludur." },
    { label: "E 440 ile denetle", explanation: "Pektinli dolgunun yayılma çapı 28 mm, pektinin eklenmediği örneğin çapı 46 mm. Bu ölçüm dolgunun jel yapısı hakkında bilgi verir." },
  ],
  answer: "E 330 asitliği ayarlamak, E 300 oksidatif esmerleşmeyi yavaşlatmak, E 440 ise jel yapısı oluşturmak için kullanılmıştır.",
  check: "Her gözlemde ne ölçtüğünü söyle. pH asitliği gösterir ve birimsizdir. Renk değiştiren bölgeleri saydık, yayılma çapını milimetreyle ölçtük.",
  pitfall: "Bileşenin sınıfını yalnız adına bakarak belirlemek, iki farklı ürün işlevini aynı saymana yol açabilir.",
};

export const appleLabelSupplement = {
  title: appleLabelTitle, figureTitle: appleLabelTitle, appendSection: true as const,
  paragraphs: [
    "Bu temsili elma dolgusu etiketinde üç katkı satırı var. Birini seç, seçilen maddenin eklendiği örnekle onun eklenmediği örneği karşılaştır. Karttaki sayılar bu ders için hazırlanmıştır.",
    "Her kartta diğer bileşenler ve gözlem koşulları aynı tutulur. Sitrik asit ve askorbik asit satırlarına özellikle bak. Birinde pH, diğerinde yüzeydeki esmerleşme izleniyor. Etiketteki işlevi seçerken hangi gözleme dayandığını belirt.",
  ],
  summary: "Bu elma dolgusunda E 440 pektin jelleştirici, E 330 sitrik asit asitlik düzenleyici, E 300 askorbik asit antioksidan olarak bildirilmiştir.",
  examples: [appleLabelExample],
};
