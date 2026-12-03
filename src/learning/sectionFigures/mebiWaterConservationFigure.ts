import { leakLitresPerDay } from "../mebiWaterConservation";
import { circle, fmt, seg, v, type El, type FigureDef } from "./figureKit";
import { axes, pad, xtick, ytick } from "./physicsFigures058Kit";

const x = (rate: number) => rate * 0.059;
const y = (litres: number) => litres * 0.023;

export const mebiWaterConservationFigure: FigureDef = {
  caption: "Kaçak debisini değiştir. Modelde kaçak 24 saat aynı hızda sürüyor. Nokta günlük hacmi gösterir.",
  alt: "Yatay eksen kaçak debisi, dikey eksen bir günlük kayıp. Doğru sıfırdan başlar. Kaydırıcıyla nokta, debi arttıkça daha yüksek günlük hacme ilerler.",
  param: { label: "Kaçak debisi", min: 0, max: 100, step: 5, init: 50, unit: " mL/dk" },
  draw: (rate) => {
    const litres = leakLitresPerDay(rate);
    const coordinate = v(x(rate), y(litres));
    const els: El[] = axes(v(0, 0), x(114), y(158), "mL/dk", "L/gün");
    for (const tick of [0, 25, 50, 75, 100]) els.push(...xtick(x(tick), 0, String(tick)));
    for (const tick of [36, 72, 108, 144]) els.push(...ytick(0, y(tick), String(tick)));
    els.push(seg(v(0, 0), v(x(100), y(leakLitresPerDay(100))), { tone: "a", bold: true }));
    if (rate > 0) {
      els.push(seg(v(coordinate[0], 0), coordinate, { tone: "muted", dash: true }),
        seg(v(0, coordinate[1]), coordinate, { tone: "muted", dash: true }));
    }
    els.push(circle(coordinate, 0.11, { tone: "warn", fill: "warn" }), ...pad(-1.15, y(182), x(121), -0.69));
    return {
      els,
      readout: [`${rate} mL/dk × 1440 dk ÷ 1000 = ${fmt(litres, 1)} L/gün.`],
    };
  },
};
