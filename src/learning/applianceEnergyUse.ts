import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement as f } from "./ohmFixedResistance";

export const applianceEnergyTitle = "Güç yüksekse tüketim de hep yüksek olur mu?";
export const applianceEnergyExampleTitle = "Buzdolabı ve fırının sürelerini karşılaştır";
export const applianceRows = [
  { name: "Buzdolabı", power: .3, hours: 24 },
  { name: "Elektrikli fırın", power: 2, hours: 1 },
  { name: "Klima", power: 1.5, hours: 4 },
  { name: "Çamaşır makinesi", power: .5, hours: 2 },
  { name: "Televizyon", power: .1, hours: 5 },
  { name: "Elektrikli süpürge", power: .6, hours: 1 },
  { name: "Bilgisayar", power: .3, hours: 8 },
] as const;

export function applianceEnergyUse(index: number, percent: number) {
  const item = applianceRows[index];
  const hours = item.hours * percent / 100;
  return { hours, power: item.power, energy: item.power * hours };
}

const example: WorkedExample = {
  title: applianceEnergyExampleTitle,
  prompt: "Tablodaki 0,3 kW buzdolabı 24 saat, 2 kW fırın 1 saat sabit güçte çalışıyor. Hangisinin tükettiği enerji daha büyük?",
  strategy: "Her cihaz için kendi gücünü kendi çalışma süresiyle çarp. Güç birimini kW, süreyi saat tut.",
  steps: [
    { label: "Buzdolabı", expression: "0,3 kW × 24 h = 7,2 kWh", explanation: "Küçük güç, uzun süreyle çarpılır." },
    { label: "Fırın", expression: "2 kW × 1 h = 2 kWh", explanation: "Güç büyük olsa da çalışma süresi kısa." },
    { label: "İki alanı karşılaştır", expression: "7,2 kWh > 2 kWh", explanation: "Güç–süre grafiğinde yüksekliği güç, tabanı süre belirler. Dikdörtgen alanı enerjiye karşılık gelir.", figureTitle: applianceEnergyExampleTitle },
  ],
  answer: "Verilen sabit güç modelinde buzdolabı 7,2 kWh, fırın 2 kWh tüketir.",
  check: "kW güçtür. kW × saat, enerji birimi kWh verir.",
  pitfall: "Cihazın etiket gücünü tek başına günlük tüketim kabul etme.",
};

export const applianceEnergySupplement = {
  title: applianceEnergyTitle,
  figureTitle: applianceEnergyTitle,
  paragraphs: [
    "Güç anlık dönüşüm hızıdır. 1 kW = 1.000 W. Sabit güçte enerji, güç ile çalışma süresinin çarpımıdır. Saat ile kW kullanınca kWh elde edilir.",
    "Tablo satırını seçip kullanılan sürenin payını değiştir. Güç aynı yükseklikte kalır. Süre kısalınca dikdörtgenin tabanı ve enerjiye karşılık gelen alan küçülür.",
    "Bunlar sabit güçle hesap alıştırmalarıdır. Evde gerçek buzdolabı ya da klima çalışma süresi ve gücü cihazın döngüsüne, ayarına ve koşullara bağlıdır.",
  ],
  summary: "Enerji (kWh) = sabit güç (kW) × süre (saat). Enerji–güç farkını birimden ve grafikteki alandan oku.",
  table: {
    headers: ["Alet", "Güç", "Süre", "Enerji"],
    rows: applianceRows.map(({ name }, index) => {
      const state = applianceEnergyUse(index, 100);
      return [name, `${f(state.power)} kW`, `${f(state.hours)} saat`, `${f(state.energy)} kWh`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
