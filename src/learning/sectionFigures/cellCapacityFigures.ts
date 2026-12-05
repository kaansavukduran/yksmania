import { capacityRows, cellCapacity, cellCapacityExampleTitle, cellCapacityTitle } from "../cellCapacity";
import { formatOhmMeasurement as format } from "../ohmFixedResistance";
import { poly, pt, seg, txt, v, type FigureDef } from "./figureKit";

function draw(index: number, elapsedPercent: number) {
  const { capacity, milliamps, totalHours, elapsedHours, remaining } = cellCapacity(index, elapsedPercent);
  const xMin = -3.14;
  const xMax = 2.96;
  const boundary = xMin + (xMax - xMin) * remaining / capacity;
  const elapsedX = xMin + (xMax - xMin) * elapsedHours / totalHours;
  return {
    els: [
      ...(remaining > 0 ? [
        poly([v(xMin, -.01), v(boundary, -.01), v(boundary, 1.2), v(xMin, 1.2)], { fill: "b" as const, tone: "b" as const }),
      ] : []),
      poly([v(xMin, -.01), v(xMax, -.01), v(xMax, 1.2), v(xMin, 1.2)], { tone: "ink", bold: true }),
      poly([v(xMax, .31), v(xMax + .29, .31), v(xMax + .29, .90), v(xMax, .90)], { fill: "muted", tone: "ink" }),
      txt(v(-.1, 1.76), `Kalan ${format(remaining)} mAh`, "c", { small: true, bold: true }),
      seg(v(xMin, -.87), v(xMax, -.87), { tone: "muted" }),
      pt(v(elapsedX, -.87), undefined, "n", "a"),
      txt(v(xMin, -1.34), "0 saat", "c", { small: true }),
      txt(v(xMax, -1.34), `${format(totalHours)} saat`, "c", { small: true }),
      txt(v(-.1, -1.96), `Geçen ${format(elapsedHours)} saat`, "c", { small: true }),
    ],
    readout: [
      `${format(capacity)} mAh ÷ ${format(milliamps)} mA = ${format(totalHours)} saat.`,
      `Geçen süre ${format(elapsedHours)} saat. Kalan kapasite ${format(remaining)} mAh.`,
    ],
  };
}

export const cellCapacityFigures = {
  [cellCapacityTitle]: {
    caption: "Kapasite ve cihaz akımı yazan tablo satırını seç. Geçen süre arttıkça pilde kalan yükü oku.",
    alt: "Yatay pil sembolündeki dolu kısım kalan yükü gösterir. Sıfırdan toplam çalışma süresine uzanan saat ölçeği aşağıdadır.",
    steps: capacityRows.map(({ capacity, milliamps }) => `${format(capacity)} mAh · ${format(milliamps)} mA`),
    param: { label: "Geçen süre payı", unit: "%", min: 0, max: 100, step: 25, init: 0 },
    draw: (elapsedPercent, step) => draw(step, elapsedPercent),
  },
  [cellCapacityExampleTitle]: {
    caption: "8.000 mAh ve 800 mA ile 5 saatte 4.000 mAh kalır.",
    alt: "Toplam ideal süre 10 saat. Beşinci saatte pil sembolü yarı dolu ve kalan kapasite 4.000 miliamper-saat.",
    draw: () => draw(3, 50),
  },
} satisfies Record<string, FigureDef>;
