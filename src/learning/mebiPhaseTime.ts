import type { GuideSection, WorkedExample } from "./guides/types";
import { heatingMass, heatingPoints } from "./heatingCurve066";

export const phaseTimeTitle = "Soğutma, saflık ve zaman ekseni";
export const phaseTimePower = 100;
const normalPoints = heatingPoints(heatingMass);
const finalEnergy = normalPoints.at(-1)!.totalKj;

export const phaseTimeDirections = [
  { name: "Isıtma", state: ["Katı ısınır", "Erime", "Sıvı ısınır", "Kaynama", "Buhar ısınır"], cool: false },
  { name: "Soğutma", state: ["Buhar soğur", "Yoğuşma", "Sıvı soğur", "Donma", "Katı soğur"], cool: true },
] as const;

export function phaseTimePoints(cool: boolean, netWatts: number) {
  const points = cool ? normalPoints.slice().reverse() : normalPoints;
  return points.map(({ temperature, totalKj }) => ({
    temperature,
    seconds: (cool ? finalEnergy - totalKj : totalKj) * 1000 / netWatts,
  }));
}

export const phaseTimeNumber = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 1,
  useGrouping: false,
});

export const phaseTimeTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Bölge", "100 W ile ısıtma", "100 W ile soğutma"],
  rows: phaseTimeDirections[0].state.map((state, i) => {
    const [startHeat, endHeat] = phaseTimePoints(false, phaseTimePower).slice(i, i + 2);
    const [startCool, endCool] = phaseTimePoints(true, phaseTimePower).slice(i, i + 2);
    return [
      String(i + 1),
      `${state} · ${phaseTimeNumber.format(endHeat.seconds - startHeat.seconds)} s`,
      `${phaseTimeDirections[1].state[i]} · ${phaseTimeNumber.format(endCool.seconds - startCool.seconds)} s`,
    ];
  }),
};

export const phaseTimeExample: WorkedExample = {
  title: "Daha hızlı soğutunca donma sıcaklığı değişir mi?",
  prompt: "100 g saf sudan sabit basınçta net 100 W ile enerji çekiliyor. Donma 334 s sürüyor. Net güç 200 W olursa grafikte donma platosunun sıcaklığı ve süresi nasıl değişir?",
  strategy: "Platonun yüksekliğini sıcaklık ekseninden, genişliğini zaman ekseninden oku.",
  steps: [
    { label: "Yüksekliği koru", explanation: "Aynı basınçta saf su donma boyunca yaklaşık 0 °C’de kalır." },
    { label: "Süreyi hesapla", expression: "t = Q / P. 334 s ÷ 2 = 167 s.", explanation: "Aynı kütlenin donması için aynı enerji çıkar. Net güç iki kat olunca süre yarıya iner.", figureTitle: phaseTimeTitle },
  ],
  answer: "Platonun yüksekliği yaklaşık 0 °C. Genişliği 334 saniyeden 167 saniyeye düşer.",
  check: "100 W × 334 s ile 200 W × 167 s aynı 33,4 kJ enerjiye karşılık gelir.",
  pitfall: "Daha uzun bir platonun daha yüksek sıcaklık gösterdiğini sanmak.",
};
