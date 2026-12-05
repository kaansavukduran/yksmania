import type { WorkedExample } from "./guides/types";

export const electricalEnergyTimeTitle = "Süre artınca enerji ve güç nasıl değişir?";
export const electricalEnergyTimeExampleTitle = "Dört saniye boyunca 12 V ve 2 A";
export const energyModelVoltage = 12;
export const energyModelResistances = [6, 3] as const;

export function electricalEnergyTime(resistance: number, seconds: number) {
  const current = energyModelVoltage / resistance;
  const charge = current * seconds;
  const power = energyModelVoltage * current;
  return { current, charge, power, energy: power * seconds };
}

const example: WorkedExample = {
  title: electricalEnergyTimeExampleTitle,
  prompt: "İdeal 12 V kaynağa 6 Ω direnç bağlı. Dört saniyede kaç coulomb geçer, kaç joule aktarılır ve dirençte güç kaç watt olur?",
  strategy: "Önce devre akımını bul. Geçen yük ile birim yük başına enerjiden toplam enerjiyi hesapla.",
  steps: [
    { label: "Akım ve toplam yük", expression: "I = 12/6 = 2 A · q = 2 × 4 = 8 C", explanation: "Akım, bir saniyede kesitten geçen yük miktarıdır." },
    { label: "Toplam enerji", expression: "E = qV = 8 × 12 = 96 J", explanation: "Aynı sonucu E = VIt ve E = I²Rt ile de bulabilirsin." },
    { label: "Saniye başına enerji", expression: "P = E/t = 96/4 = 24 W", explanation: "Dört yerine sekiz saniye sürseydi toplam enerji iki kat olurdu. Akım ve gerilim sabit olduğu için güç aynı kalır.", figureTitle: electricalEnergyTimeExampleTitle },
  ],
  answer: "8 C, 96 J ve 24 W.",
  check: "12 V × 2 A = 24 W. Dört saniye sonunda 24 J/s × 4 s = 96 J.",
  pitfall: "Süre uzadığı için güç de yükseldi sanma. Burada artan, biriken toplam enerjidir.",
};

export const electricalEnergyTimeSupplement = {
  title: electricalEnergyTimeTitle,
  figureTitle: electricalEnergyTimeTitle,
  paragraphs: [
    "12 V, her coulomb için 12 J enerji aktarımı demektir. Sabit 2 A, her saniyede 2 C yük geçmesi demektir. Bir saniyede aktarılan 24 J, 24 W güçtür.",
    "Süreyi uzat. Kesitten geçen toplam yük q = I × t ve aktarılan enerji E = V × I × t artar. V ve I sabit olduğunda P = V × I değişmez. Enerji–zaman grafiğinin eğimi gücü verir.",
    "Direnci değiştirince akım da değişir. Gerilim sabit tutulduğunda 3 Ω’luk model 6 Ω’luk modelden iki kat akım çeker. E = I²Rt hesaplanırken yeni I ve yeni R birlikte kullanılır.",
  ],
  summary: "E = qV = VIt = I²Rt. Güç P = E/t = VI. V ve I sabitse süre toplam enerjiyi değiştirir.",
  table: {
    headers: ["Direnç", "Süre", "Geçen yük", "Enerji", "Güç"],
    rows: energyModelResistances.map(resistance => {
      const state = electricalEnergyTime(resistance, 4);
      return [`${resistance} Ω`, "4 s", `${state.charge} C`, `${state.energy} J`, `${state.power} W`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
