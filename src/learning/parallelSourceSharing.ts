import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement as f } from "./ohmFixedResistance";

export const parallelSourceSharingTitle = "Özdeş paralel piller akımı nasıl paylaşır?";
export const parallelSourceSharingExampleTitle = "Üç paralel pilin ampermetresi";
export const parallelCellEmf = 12;
export const parallelReceiverResistance = 3;

export function parallelSourceSharing(count: number, internalResistance: number) {
  const equivalentInternal = internalResistance / count;
  const current = parallelCellEmf / (parallelReceiverResistance + equivalentInternal);
  return { current, branchCurrent: current / count, terminalVoltage: current * parallelReceiverResistance, equivalentInternal };
}

const example: WorkedExample = {
  title: parallelSourceSharingExampleTitle,
  prompt: "Üç özdeş 12 V üretecin iç direnci ayrı ayrı 3 Ω. Aynı kutuplar paralel bağlı ve dış direnç 3 Ω. Ana ampermetre ile voltmetre ne gösterir?",
  strategy: "Özdeş kaynakların ortak EMK değeri 12 V kalır. Üç eşit iç direnç simetrik kollar arasında akımı paylaşır.",
  steps: [
    { label: "İç eşdeğeri bul", expression: "rₑş = 3 Ω / 3 = 1 Ω", explanation: "Özdeş kolların aynı EMK’si korunur. İç dirençlerin paralel eşdeğeri küçülür." },
    { label: "Ana akımı ve uç gerilimini hesapla", expression: "I = 12 / (3 + 1) = 3 A · V = 3 × 3 = 9 V", explanation: "Dış koldaki ampermetre bütün akımı okur. Her üretecin koldaki katkısı 1 A’dır.", figureTitle: parallelSourceSharingExampleTitle },
  ],
  answer: "Ana ampermetre 3 A, voltmetre 9 V. Her üreteç 1 A sağlar.",
  check: "Her pilde iç düşüm 1 A × 3 Ω = 3 V. 12 − 3 = 9 V, üç kolun ortak uç gerilimidir.",
  pitfall: "Seri bağlantıdaki gibi 12 + 12 + 12 V toplama. Aynı iki düğüm arasında gerilim ortaktır.",
};

export const parallelSourceSharingSupplement = {
  title: parallelSourceSharingTitle,
  figureTitle: parallelSourceSharingTitle,
  paragraphs: [
    "Özdeş paralel pillerin artı uçları aynı düğüme, eksi uçları diğer düğüme bağlıdır. Üç pil de aynı uç gerilimini paylaşır. Özdeşlik aynı EMK ve aynı iç direnç varsayımıdır.",
    "Simetrik kollarda akım eşit bölünür. Üç kolun her biri I/3 verir. Ana koldaki ampermetre bu üçünün toplamını, voltmetre ortak iki düğüm arasındaki gerilimi okur.",
    "Üretecin iç direncini azaltıp ölçüme bak. Küçük iç direnç sınırında uç gerilimi ortak EMK’ye yaklaşır. Tam ideal sıfır iç dirençte tek başına gerilim denklemi, ayrı pil akımlarını belirlemez. Eşit paylaşım, aynı iç dirence sahip kolların simetrisinden gelir.",
  ],
  summary: "Özdeş n paralel üreteçte ε ortak, iç eşdeğer r/n. Eşit kollarda bir pil I/n taşır. Ölçülen ortak uç gerilimi ε − (I/n)r.",
  table: {
    headers: ["Özdeş pil", "Eşdeğer iç direnç", "Ana akım", "Kol başına", "Ortak gerilim"],
    rows: [1, 2, 3].map(count => {
      const state = parallelSourceSharing(count, 3);
      return [String(count), `${f(state.equivalentInternal)} Ω`, `${f(state.current)} A`, `${f(state.branchCurrent)} A`, `${f(state.terminalVoltage)} V`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
