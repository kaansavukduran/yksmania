import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement } from "./ohmFixedResistance";

export const cellCapacityTitle = "Pil kapasitesi ve çalışma süresi";
export const cellCapacityExampleTitle = "8.000 mAh ve 800 mA ile ideal süre";
export const capacityRows = [
  { capacity: 4000, milliamps: 20 },
  { capacity: 6000, milliamps: 100 },
  { capacity: 8000, milliamps: 4000 },
  { capacity: 8000, milliamps: 800 },
] as const;

export function cellCapacity(index: number, elapsedPercent: number) {
  const { capacity, milliamps } = capacityRows[index];
  const totalHours = capacity / milliamps;
  const elapsedHours = totalHours * elapsedPercent / 100;
  return { capacity, milliamps, totalHours, elapsedHours, remaining: capacity - milliamps * elapsedHours };
}

const example: WorkedExample = {
  title: cellCapacityExampleTitle,
  prompt: "İdeal olarak 8.000 mAh kapasitenin tamamı kullanılabiliyor. Cihaz sabit 800 mA çekerse kaç saat çalışır?",
  strategy: "Sabit akımda bir saatte kullanılan mAh değerini düşün. Toplam mAh’yi bu değere böl.",
  steps: [
    { label: "Birimleri birlikte yaz", expression: "t = 8.000 mAh / 800 mA", explanation: "mA sadeleşir. Kalan birim saattir." },
    { label: "Çalışma süresini hesapla", expression: "t = 10 saat", explanation: "Beş saat geçtiğinde kapasitenin yarısı kullanılmıştır. Sabit 800 mA ile ilk ve ikinci beş saatte aynı miktar yük geçer.", figureTitle: cellCapacityExampleTitle },
  ],
  answer: "İdeal modelde 10 saat.",
  check: "800 mA × 10 saat = 8.000 mAh.",
  pitfall: "8.000 mAh değerini enerjinin veya cihaz akımının birimi sanma.",
};

export const cellCapacitySupplement = {
  title: cellCapacityTitle,
  figureTitle: cellCapacityTitle,
  paragraphs: [
    "mAh elektrik yükü kapasitesini belirtir. 1 Ah = 3.600 C. Pilin enerjisini tahmin etmek için gerilim de gerekir. Gerilimi sabit alabiliyorsan volt ile amper-saati çarparak yaklaşık Wh bulabilirsin.",
    "Sabit akım ve tam kullanılabilir kapasite varsayımında süre, kapasitenin akıma oranıdır. Aynı pil daha büyük sabit akımla daha kısa süre çalışır. Gerçek pilde çekilen akım, sıcaklık ve cihazın kapanma gerilimi süreyi değiştirebilir.",
    "Tablodaki her cihazı sırayla aç. Geçen sürenin payı değiştiğinde kalan mAh’nin aynı hesaba göre nasıl azaldığını oku.",
  ],
  summary: "İdeal süre (saat) = kapasite (mAh) ÷ sabit akım (mA). Kapasite yükü ölçer. Enerji için gerilim bilgisi gerekir.",
  table: {
    headers: ["Kapasite", "Sabit akım", "İdeal çalışma süresi"],
    rows: capacityRows.slice(0, 3).map(({ capacity, milliamps }) => [
      `${formatOhmMeasurement(capacity)} mAh`, `${formatOhmMeasurement(milliamps)} mA`, `${capacity / milliamps} saat`,
    ]),
  },
  examples: [example],
  appendSection: true as const,
};
