import { capacity, firstSizes, logisticWeek } from "../carryingCapacityTimeEvidence";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

const x = (week: number) => 106 + 18.5 * week;
const y = (size: number) => 340 - 1.65 * size;
const count = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
const signed = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2, signDisplay: "exceptZero" });

export const carryingCapacityTimeFigure = mk({
  caption: "Varsayımsal lojistik model. Taşıma kapasitesi 120 birey. Birlikte okunan çizgi, hafta ve hız aynı denklemden hesaplanır.",
  alt: "Zaman yatay eksende, birey sayısı düşey eksende. Kesikli K çizgisi 120 bireydedir. Sekizle başlayan yol alttan yükselir, 160 ile başlayan yol üstten alçalır. Seçilen noktada hafta, sayı ve değişim hızı metinde okunur.",
  h: 430,
  steps: firstSizes.map(size => `${size} bireyle başla`),
  param: { label: "Hafta", min: 0, max: 20, step: 1, init: 0, plain: true },
  draw: (week, index) => {
    const initial = firstSizes[index];
    const { size, rate } = logisticWeek(week, initial);
    return {
      els: [
        T(276, 26, "Birey sayısı", "c", { bold: true }),
        L(x(0), y(0), x(20), y(0)),
        L(x(0), y(0), x(0), y(167)),
        ...[0, 40, 80, 120, 160].map(value => T(77, y(value), String(value), "c")),
        ...[0, 5, 10, 15, 20].map(value => T(x(value), 367, String(value), "c")),
        T(288, 401, "Hafta", "c"),
        L(x(0), y(capacity), x(20), y(capacity), { tone: "muted", dash: true }),
        T(489, y(capacity) - 17, "K", "c", { bold: true }),
        PL(Array.from({ length: 81 }, (_, j) => [x(j / 4), y(logisticWeek(j / 4, initial).size)]), { open: true, tone: "c", bold: true }),
        C(x(week), y(size), 7, { tone: "a", fill: "a" }),
      ],
      readout: [`${week}. hafta: yaklaşık ${count.format(size)} birey. Anlık değişim ${signed.format(rate)} birey/hafta.`],
    };
  },
});
