import { power039Fraction, power039Growth, power039Scalar } from "../powersSource039Model";
import { seg, txt, v, type FigureDef } from "./figureKit";
import { nf, pad, rect } from "./mathFigures062TytKit";

const initialStock = 800;
const steps = ["Başlangıç", "Birinci tur", "İkinci tur", "Üçüncü tur"];
const chartHeight = 4.8;

export const powersDecayFigure: FigureDef = {
  caption: "Her turdan sonra kalan miktarı çizimde gör. Azalmayı %0, %50 ve %100 seçerek aynı başlangıcı karşılaştır.",
  alt: "Sütunlar 0, 1, 2 ve 3 tamamlanan tura aittir. İlk sütun 800 birimdir. Her İleri düğmesi bir sonraki turun sütununu açar.",
  param: { label: "Her turdaki azalma", min: 0, max: 100, step: 25, init: 50, unit: "%" },
  steps,
  draw: (percent, step) => {
    const remainingPercent = 100 - percent;
    const growth = power039Growth(power039Fraction(initialStock), power039Fraction(remainingPercent, 100), step);
    if (!growth.ok) throw new Error("SOURCE_DECAY_CASE");
    const values = growth.values.map(({ value }) => power039Scalar(value));
    return {
      els: [
        seg(v(0, 0), v(12, 0), { tone: "muted" }),
        ...steps.map((_, index) => txt(v(1.5 + 3 * index, -0.3), String(index), "s", { bold: index === step })),
        ...values.flatMap((amount, index) => {
          const center = 1.5 + 3 * index;
          const height = chartHeight * amount / initialStock;
          const tone = index === step ? "b" : "a";
          return [
            amount > 0
              ? rect(center - 0.78, 0, 1.56, height, tone)
              : seg(v(center - 0.78, 0), v(center + 0.78, 0), { tone, bold: true }),
            txt(v(center, height + 0.23), nf(amount, 3), "n", { bold: index === step, tone }),
          ];
        }),
        ...pad(-0.45, chartHeight + 1.1, 12.4, -1),
      ],
      readout: [
        `Azalma %${percent}. Kalan pay %${remainingPercent}, çarpan ${nf(remainingPercent / 100, 2)}.`,
        step === 0
          ? `Henüz tur tamamlanmadı. Başlangıç ${initialStock} birim.`
          : `${step}. tur: ${nf(values[step - 1], 3)} × ${nf(remainingPercent / 100, 2)} = ${nf(values[step], 3)} birim.`,
      ],
    };
  },
};
