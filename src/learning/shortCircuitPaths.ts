import type { WorkedExample } from "./guides/types";

export const shortCircuitPathsTitle = "İki düğüm arasında kısa devre yolu";
export const shortCircuitExampleTitle = "Yan kolda ampuller neden sönük?";
const internalResistance = 1;
const emf = 6;
const lampResistance = 4;

export const shortCircuitCases = [
  { name: "İki lambanın altında tel", lamps: 2, voltmeterBranch: false, shuntMeter: false },
  { name: "Tek lambanın üstünde tel", lamps: 1, voltmeterBranch: false, shuntMeter: false },
  { name: "Ampermetre yan kolda", lamps: 1, voltmeterBranch: true, shuntMeter: true },
] as const;

export function shortCircuitPaths(index: number, closesShunt: boolean) {
  const { lamps } = shortCircuitCases[index] ?? shortCircuitCases[0];
  const externalResistance = closesShunt ? 0 : lampResistance / lamps;
  const sourceCurrent = emf / (internalResistance + externalResistance);
  const railVoltage = sourceCurrent * externalResistance;
  return { emf, internalResistance, sourceCurrent, railVoltage, lampCurrent: railVoltage / lampResistance };
}

export function formatShortCircuitReading(quantity: number) {
  return quantity.toLocaleString("tr-TR", { maximumFractionDigits: 3 });
}

const example: WorkedExample = {
  title: shortCircuitExampleTitle,
  prompt: "İki adet 4 Ω lamba aynı iki düğüm arasında paralel. İç direnci 1 Ω olan 6 V’luk kaynak bağlı. Lambalara paralel ideal tel kolu kapanırsa her lambadan ne kadar akım geçer?",
  strategy: "Telin iki ucunu izle. İdeal tel kapanınca lambaların da bağlandığı iki düğüm aynı potansiyele gelir.",
  steps: [
    { label: "Düğüm farkını bul", expression: "U₁₂ = 0 V", explanation: "İdeal tel üzerinde gerilim düşümü sıfır. Paraleldeki bütün kollar ortak iki düğümü kullanır.", figureTitle: shortCircuitExampleTitle },
    { label: "Lamba akımını ayrı bul", expression: "I(lamba) = 0 / 4 = 0 A", explanation: "Kaynak akımı lambalardan geçmez. İdeal örnekte şönt kolundan 6 A geçer ve kaynağın iç direnci akımı sınırlar." },
  ],
  answer: "Her lambadan 0 A geçer.",
  check: "6 V kaynak emk’si modelin iç direncinde düşer. Dış uçlar arasındaki gerilim 0 V olur.",
  pitfall: "Kaynak akımı ile lamba kolunun akımını aynı saymak.",
};

export const shortCircuitSupplement = {
  title: shortCircuitPathsTitle,
  figureTitle: shortCircuitPathsTitle,
  paragraphs: [
    "Devrede aynı iki düğüme bağlanan bütün kolların uçları arasındaki gerilim aynıdır. Aralarına ideal tel veya ideal ampermetre konursa bu iki düğüm aynı potansiyele gelir. Bu durumda lambaların gerilimi ve akımı sıfırdır.",
    "Modelde kaynak 6 V, iç direnç 1 Ω ve her lamba 4 Ω. Kol açıkken aynı iki düğüm arasında gerilim vardır ve lambadan akım geçer. Sıfır dirençli yan kol kapanınca kaynak akımı artabilir, lamba akımı düşer.",
    "Üçüncü çizimde voltmetre başka bir lambayla seri. İdeal voltmetrenin direnci sonsuz kabul edildiğinden bu koldan akım geçmez. Dirençler ve akımlar ideal öğretim hesabıdır.",
  ],
  summary: "Önce tel veya ideal ampermetrenin birleştirdiği iki düğümü bul. Lamba kollarının gerilimi ortak düğüm farkıdır.",
  table: {
    headers: ["Şönt kolu kapanınca", "Düğüm farkı", "Lamba başına", "Kaynak akımı"],
    rows: shortCircuitCases.map(({ name }, index) => {
      const s = shortCircuitPaths(index, true);
      return [name, `${s.railVoltage} V`, `${s.lampCurrent} A`, `${s.sourceCurrent} A`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
