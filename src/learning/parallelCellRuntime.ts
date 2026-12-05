import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement as f } from "./ohmFixedResistance";

export const parallelCellRuntimeTitle = "Bir paralel pil devreden çıkınca ne değişir?";
export const parallelCellRuntimeExampleTitle = "Dört pilin bir kolu açılırsa";
export const parallelRuntimeModes = [
  { name: "Üç pil", branches: 3, active: 3 },
  { name: "Dört pil", branches: 4, active: 4 },
  { name: "Dördüncü kol açık", branches: 4, active: 3 },
] as const;
export const runtimeCellVoltage = 12;
export const runtimeLoadResistance = 4;

export function parallelCellRuntime(mode: number, capacity: number) {
  const { branches, active } = parallelRuntimeModes[mode];
  const current = runtimeCellVoltage / runtimeLoadResistance;
  const perActiveCell = current / active;
  const hours = capacity / perActiveCell;
  return { branches, active, current, perActiveCell, hours };
}

const example: WorkedExample = {
  title: parallelCellRuntimeExampleTitle,
  prompt: "Bir yük 12 V’ta 3 A çekiyor. Özdeş 1,5 Ah dört pil paralel bağlı ve akımı eşit paylaşıyor. Başlangıçta bir pilin kolu açılırsa her etkin pil kaç amper taşır?",
  strategy: "Yük aynı 12 V’u gördüğü için önce ana akımı sabit tut. Ardından çalışan kol sayısını kullan.",
  steps: [
    { label: "Dört çalışan pil", expression: "3 A / 4 = 0,75 A", explanation: "Dört özdeş kol toplam 3 A’yı paylaşır." },
    { label: "Üç çalışan pil", expression: "3 A / 3 = 1 A", explanation: "Açılan kolun akımı sıfır. Kalan üç kolun her biri 1 A taşır.", figureTitle: parallelCellRuntimeExampleTitle },
  ],
  answer: "Her etkin pil 1 A. Aynı kabul altında çalışma süresi 2 saatten 1,5 saate iner.",
  check: "Üç etkin kolun toplamı 3 A. Açılan kolun 0 A katkısı sonucu değiştirmez.",
  pitfall: "Pillerden biri ayrılınca ana akımın dörtte bir eksileceğini düşünme. Bu ideal yük modelinde artan, çalışan pillerin payıdır.",
};

export const parallelCellRuntimeSupplement = {
  title: parallelCellRuntimeTitle,
  figureTitle: parallelCellRuntimeTitle,
  paragraphs: [
    "Aynı küçük iç dirence sahip özdeş pillerin paralel kolları akımı eşit paylaşır. İç direnç düşüşü ihmal edildiğinde yükün gerilimi 12 V, 4 Ω yükün ana akımı 3 A kalır.",
    "Dört çalışan pilden biri başlangıçta açık devre kalırsa bu koldan akım geçmez. Kalan piller yükü beslemeyi sürdürür. Her etkin pil daha büyük akım verdiği için aynı kullanılabilir kapasiteyle ideal çalışma süresi kısalır.",
    "Bir pilin tükenmesi, kullanılabilir kimyasal enerji ve yük kapasitesiyle birlikte değerlendirilir. Deşarjda yükseltgenme anotta elektron verilmesidir. Çalışma süresini çıkış akımı kadar pilin yapısı, sıcaklık ve kesme gerilimi de etkileyebilir.",
  ],
  summary: "Yük gerilimi sabitse ana akım sabit kalır. Kol başına akım = ana akım / etkin pil sayısı. İdeal süre = bir pilin Ah değeri / o pilin akımı.",
  table: {
    headers: ["Bağlantı", "Ana akım", "Etkin pil başına", "1,5 Ah için ideal süre"],
    rows: parallelRuntimeModes.map(({ name }, mode) => {
      const state = parallelCellRuntime(mode, 1.5);
      return [name, `${f(state.current)} A`, `${f(state.perActiveCell)} A`, `${f(state.hours)} saat`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
