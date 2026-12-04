import { fmt, type El } from "./figureKit";
import { L, R, T, mk } from "./biologyFigures060Kit";

const stages = [
  { label: "Tüpe giriş", water: 1, solute: 1, detail: "Başlangıçta örnek miktar ile tüp sıvısının hacmi aynı sayısal değerdedir. Birim hacme bir birim çözünen düşer." },
  { label: "Proksimal tüp sonu", water: 0.35, solute: 0.35, detail: "Su ve toplam çözünen birlikte azaldığında hacim azalır. İkisi aynı oranda azalırsa derişim yaklaşık aynı kalır." },
  { label: "İnen kol sonu", water: 0.23, solute: 0.35, detail: "İnen koldan su geri emilebilir. Bu örnekte çözünen miktarı aynı kalırken hacim azalır ve tüp sıvısı yoğunlaşır." },
  { label: "Çıkan kol sonu", water: 0.23, solute: 0.20, detail: "Çıkan kolda tuz geri alınırken bu örnekte hacim aynı kalır. Çözünen azalınca derişim düşer." },
];

export const tubularConcentrationFigure = mk({
  caption: "Temsili modelde tüp sıvısının hacmini ve çözünen miktarını birlikte izle. Derişimi bölerek hesapla.",
  alt: "Ayrı kolonlar tüp sıvısının hacmini ve çözünenin miktarını gösterir. Proksimal tüpten sonra ikisi birlikte azalır. İnen kolda hacim, çıkan kolda çözünen miktarı ayrıca düşer.",
  h: 394,
  steps: stages.map(({ label }) => label),
  param: { label: "Başlangıç hacmi", min: 80, max: 120, step: 5, init: 100, unit: " mL" },
  draw: (initial, step) => {
    const stage = stages[step];
    const volume = Math.round(initial * stage.water * 100) / 100;
    const quantity = Math.round(initial * stage.solute * 100) / 100;
    const level = (amount: number) => 288 - 1.55 * amount;
    const els: El[] = [
      R(75, level(volume), 222, 288, { tone: "c", fill: "c", bold: true }),
      R(310, level(quantity), 457, 288, { tone: "warn", fill: "warn", bold: true }),
      L(45, 288, 488, 288, { tone: "ink" }),
      T(148, level(volume) - 24, `${fmt(volume, 2)} mL`, "c", { tone: "c", bold: true }),
      T(383, level(quantity) - 24, `${fmt(quantity, 2)} birim`, "c", { tone: "warn", bold: true }),
      T(148, 328, "Hacim", "c", { bold: true }),
      T(383, 328, "Çözünen miktarı", "c", { bold: true }),
    ];
    return { els, readout: [
      stage.detail,
      `Derişim = ${fmt(quantity, 2)} ÷ ${fmt(volume, 2)} = ${fmt(quantity / volume, 2)} birim/mL.`,
    ] };
  },
});
