import { describeData } from "./forge015Math";
import type { WorkedExample } from "./guides/types";

export const medianTrackTitle = "Bir gözlem ortadan geçerse ne olur?";

export function waitingTimes(minutes: number) {
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 30) throw new RangeError("0–30 dakika seç.");
  const { sum, sorted, mean, median, range } = describeData([4, 8, 12, 16, minutes]);
  if (mean === null || median === null || range === null) throw new Error("Beş süre gerekli.");
  const rank = sorted.lastIndexOf(minutes) + 1;
  const tie = sorted.indexOf(minutes) < rank - 1;
  const position = "Son gün " + rank + ". sırada." + (tie ? " Eşit süreleri yan yana yazdık. Son günü ikinci gösterdik." : "");
  const reason = minutes > 12 ? "Son gün 12’yi geçti. Üçüncü sırada 12 kaldı."
    : minutes < 8 ? "Son gün 8’den kısa. Üçüncü sırada 8 var."
    : tie ? "Aynı süre iki kez ölçüldü. Üçüncü değer bu çiftin içinde."
    : "Son günün süresi 8 ile 12 arasında. Tam ortaya yerleştiği için ortanca da onunla değişir.";
  const average = mean.toLocaleString("tr-TR");
  return { minutes, sorted, rank, position, sum, mean, average, median, range, reason };
}

const queueExample: WorkedExample = {
  title: "Bilet kuyruğunda son gün",
  prompt: "İlk dört gün bilet kuyruğunda 4, 8, 12 ve 16 dakika bekledin. Son gün 30 dakika yerine 10 dakika bekleseydin ortalama ve ortanca ne kadar azalırdı?",
  strategy: "Ortalama için toplamı, ortanca için sıralamayı karşılaştır. Her iki durumda da beş gün var.",
  steps: [
    { label: "İlk durumu sırala", expression: "4, 8, 12, 16, 30", explanation: "Ortadaki süre 12 dakika. Ortalama 70 ÷ 5 = 14 dakika." },
    { label: "Kısa süreyi yerine koy", expression: "4, 8, 10, 12, 16", explanation: "10 dakika üçüncü sıraya yerleşti. Ortalama 50 ÷ 5 = 10 dakika." },
    { label: "Azalmaları karşılaştır", expression: "14 − 10 = 4 ve 12 − 10 = 2", explanation: "Toplamdaki 20 dakikalık fark beş güne bölünür. Ortancadaki farkı üçüncü sıranın değişmesi belirler." },
  ],
  answer: "Ortalama 4 dakika, ortanca 2 dakika azalır.",
  check: "Açıklık da değişir. Önce 30 − 4 = 26, sonra 16 − 4 = 12 dakika.",
  pitfall: "Son günü hep son sırada tutmak. Ortancayı bulmadan önce yeni listeyi sırala.",
};

export const medianTrackSupplement = {
  title: medianTrackTitle, figureTitle: medianTrackTitle, appendSection: true as const, examples: [queueExample],
  paragraphs: [
    "Bir haftanın beş gününde bilet kuyruğunda beklediğin süreleri karşılaştır. İlk dört günü sabit tut. Beşinci gün için 30 dakikadan başla ve süreyi kısalt.",
    "Ortalama, toplam süreyi beş güne eşit paylaştırır. Ortanca, küçükten büyüğe sıraladığın beş sürenin üçüncüsüdür. Açıklık, en uzun ve en kısa bekleyiş arasındaki farktır.",
  ],
  summary: "4, 8, 12, 16 ve değişken bir bekleme süresinde ortanca 8 ile 12 arasında kalır. Değişken süre 8 ile 12 arasındaysa ortanca o süredir. Son güne 5 dakika eklemek ortalamayı 1 dakika artırır.",
};
