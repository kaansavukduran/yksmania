import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement } from "./ohmFixedResistance";

export const threeParallelTitle = "Üç paralel kolda akımın dağılımı";
export const threeParallelExampleTitle = "Bir kol açılınca ana akım ne olur?";
export const parallelSupplyVoltage = 12;

export function threeParallelMeasurements(thirdResistance: number, thirdClosed: boolean) {
  const resistances = [12, 6, thirdResistance] as const;
  const voltages = [parallelSupplyVoltage, parallelSupplyVoltage, thirdClosed ? parallelSupplyVoltage : 0];
  const branchCurrents = resistances.map((resistance, i) => voltages[i] / resistance);
  const sourceCurrent = branchCurrents.reduce((sum, current) => sum + current, 0);
  return { resistances, voltages, branchCurrents, sourceCurrent, equivalent: parallelSupplyVoltage / sourceCurrent };
}

const closed = threeParallelMeasurements(4, true);
const open = threeParallelMeasurements(4, false);
const f = formatOhmMeasurement;
const example: WorkedExample = {
  title: threeParallelExampleTitle,
  prompt: "12 Ω, 6 Ω ve 4 Ω dirençler 12 V ideal kaynağa paralel. 4 Ω’luk kolun anahtarı açılırsa kaynak ve diğer kol akımları nasıl değişir?",
  strategy: "Önce üç kolu ayrı hesapla. Sonra açılan kolun akımını sıfır kabul edip kalanları yeniden topla.",
  steps: [
    { label: "Kapalı kolları oku", expression: "12/12 = 1 A · 12/6 = 2 A · 12/4 = 3 A", explanation: "Kapalı üç kol aynı iki düğüme bağlı. Her direncin uçlarında 12 V var." },
    { label: "Üçüncü kolu ayır", expression: `I = 1 + 2 + 0 = ${f(open.sourceCurrent)} A`, explanation: "Üçüncü direnç sol düğümden ayrılınca o dirençten akım geçmez. İdeal kaynak diğer iki kolun gerilimini korur.", figureTitle: threeParallelExampleTitle },
  ],
  answer: "Ana akım 6 A’dan 3 A’ya düşer. İlk iki kol 1 A ve 2 A’da kalır.",
  check: "Kaynak gerilimi 12 V ile aynı. Eşdeğer direnç 2 Ω’dan 4 Ω’a çıkar.",
  pitfall: "Ana akım değiştiği için sağlam paralel kolların da aynı oranda değiştiğini düşünmek.",
};

export const threeParallelSupplement = {
  title: threeParallelTitle,
  figureTitle: threeParallelTitle,
  paragraphs: [
    "Aynı iki düğümü paylaşan kapalı paralel kolların gerilimleri aynıdır. Her kolun akımını o kolun direncine göre hesapla.",
    "Ana akım sol düğümden kollara ayrılır. Alt kolu geçtikten sonra geriye orta ve üst kolun akımları kalır. Üç kol akımının toplamı kaynak akımıdır.",
    "İdeal kaynak uçlar arasındaki 12 V’u korur. Bir kol açıldığında yalnız o kolun akımı sıfırlanır. Açık anahtar üzerindeki gerilim ile devreden ayrılan direncin gerilimini ayrı düşün.",
  ],
  summary: "Kapalı kollar aynı gerilimi paylaşır. Düğümde akımlar toplanır. Açılan kol mevcut diğer kolların uç gerilimini değiştirmez.",
  table: {
    headers: ["Üst kol", "Alt kol", "Orta kol", "Üst kol akımı", "Ana akım"],
    rows: [
      ["Kapalı", ...closed.branchCurrents.map(value => `${f(value)} A`), `${f(closed.sourceCurrent)} A`],
      ["Açık", ...open.branchCurrents.map(value => `${f(value)} A`), `${f(open.sourceCurrent)} A`],
    ],
  },
  appendSection: true as const,
  examples: [example],
};
