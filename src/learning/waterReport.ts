import type { WorkedExample } from "./guides/types";
import { hardnessBand } from "./mebiWaterHardness";

export const waterReportTitle = "Ölçüm tablosu hangi sonucu destekler?";
export const waterSource = "https://cdn.iski.istanbul/uploads/KASIMSUKALITE_70da0c0254.pdf#page=2";

// İSKİ, Kasım 2026, fiziksel sayfa 2. Kurşun sütunu sonuç için açık bir üst sınır verir.
export const samples = [
  { plant: "Elmalı", hardness: 124, nitrate: 5.80, leadBelow: 2 },
  { plant: "Kağıthane 1", hardness: 212, nitrate: 4.87, leadBelow: 2 },
  { plant: "Taşoluk", hardness: 155, nitrate: 1.89, leadBelow: 2 },
] as const;
export const reports = {
  hardness: { title: "Sertlik", unit: "mg/L CaCO₃ eşdeğeri", digits: 0, max: 240,
    choices: ["Kağıthane 1 en sert suya sahip.", "Kağıthane 1 en kirli suya sahip."],
    answer: 0, why: "212 mg/L üç değerin en büyüğü. Sertlik esas olarak kalsiyum ve magnezyum iyonlarıyla ilgilidir. Tek başına kirlilik sırasını vermez." },
  nitrate: { title: "Nitrat", unit: "mg/L", digits: 2, max: 6,
    choices: ["Elmalı’daki nitrat kesinlikle gübreden geliyor.", "Elmalı’nın nitrat ortalaması diğer ikisinden yüksek."],
    answer: 1, why: "5,80 mg/L en büyük değer. Bu ölçüm nitratın nereden geldiğini açıklamaz. Kaynağı belirlemek için aynı dönemde suyun geçtiği farklı yerlerden de veri gerekir." },
  leadBelow: { title: "Kurşun", unit: "µg/L", digits: 1, max: 2,
    choices: ["Üç tesiste de kurşun hiç yok.", "Üç ortalamanın sayısal sırası belirlenemez."],
    answer: 1, why: "Her sonuç 2,0 µg/L’nin altında. Örneğin 0,4 ve 1,1 de bu koşula uyar. Üç değerin eşit ya da sıfır olduğu sonucuna varamayız." },
} as const;

export type Metric = keyof typeof reports;
export const metrics = Object.keys(reports) as Metric[];
export function reportRows(metric: Metric) {
  const { digits, max } = reports[metric];
  const open = metric === "leadBelow";
  return samples.map(row => {
    const value = row[metric];
    const text = value.toFixed(digits).replace(".", ",");
    return {
      plant: row.plant, open, fraction: value / max,
      shown: open ? "<" + text : text,
      spoken: open ? text + " değerinden küçük" : text,
      band: metric === "hardness" ? hardnessBand(value).name : undefined,
    };
  });
}

export const reportExample: WorkedExample = {
  title: "En yüksek iki ölçüm aynı tesiste mi?",
  prompt: "Kasım 2026 raporundaki Elmalı, Kağıthane 1 ve Taşoluk sütunlarında sertlik sırasıyla 124, 212, 155 mg/L CaCO₃ eşdeğeri. Aynı sırayla nitrat 5,80, 4,87 ve 1,89 mg/L. En sert suyun nitratı da en yüksek mi?",
  strategy: "Aynı özelliğin üç değerini kendi içinde karşılaştır. İki özelliğin en yüksek olduğu tesisleri bul.",
  steps: [
    { label: "Sertlik", explanation: "212 en büyük değer. İkinci tesis Kağıthane 1." },
    { label: "Nitrat", explanation: "5,80 en büyük değer. İlk tesis Elmalı." },
    { label: "Sınırı belirle", explanation: "Bu iki ölçüm suyun genel kalitesini tek başına belirlemez. Başka kirleticiler ve mikrobiyolojik ölçümler de gerekir." },
  ],
  answer: "Hayır. Bu üç tesis içinde sertlik Kağıthane 1’de, nitrat Elmalı’da en yüksek.",
  check: "Sertlikte ilk sıradaki Kağıthane 1, nitratta 4,87 mg/L ile ikinci.",
  pitfall: "Farklı maddelere ait sayıları tek bir kirlilik sırası gibi okumak.",
};
export const waterReportNote = {
  title: waterReportTitle, figureTitle: waterReportTitle, appendSection: true as const, examples: [reportExample],
  paragraphs: [
    "Bir su raporunda önce ayı, tesisi ve ölçülen özelliği bul. Burada her satır bir arıtma tesisinin aylık ortalamasını gösteriyor. Bir gün alınmış tek bir örnekten ya da bütün kentin suyundan söz etmiyoruz.",
    "Sertlik, çoğunlukla çözünmüş kalsiyum ve magnezyum iyonlarının etkisini kalsiyum karbonat (CaCO₃) eşdeğeriyle verir. Nitrat ayrı bir iyondur. Ağır metal olan kurşun için çok daha küçük bir birim kullanılır. Bir miligram (mg) bin mikrogramdır (µg).",
    "Bir ölçüm hangi maddeden ne kadar bulunduğu hakkında bilgi verir. Kirleticinin hangi kaynaktan geldiğini göstermek için başka kanıtlar gerekir. Su kaynaklarına metal taşınmasını azaltmak için atık pilleri ayrı toplama noktalarına vermek bir önlemdir.",
  ],
  summary: "Her özelliği aynı birimde ve aynı dönemde karşılaştır. Üç tesiste en yüksek sertlik Kağıthane 1’de, en yüksek nitrat Elmalı’da. Kurşun satırındaki <2,0 µg/L ifadesi ölçümlerin sıralanmasına yetmez. Tek bir değerle kirliliğin kaynağını belirleyemezsin.",
};
