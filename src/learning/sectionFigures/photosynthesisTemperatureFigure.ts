import { temperatureRates } from "../photosynthesisTemperature";
import { A, C, L, mk, PL, T } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const x = (temperature: number) => 60 + temperature * 9.5;
const y = (rate: number) => 250 - rate * 1.92;

export const photosynthesisTemperatureFigure = mk({
  caption: "Sürgüyle aynı sıcaklıktaki iki noktayı oku. Örnek modelde zayıf ve güçlü ışık koşulları sabit tutulur. Eğri değerleri temsilîdir.",
  alt: "Yatay eksen sıcaklık, düşey eksen göreli fotosentez hızı. Güçlü ışıkta 30 dereceye kadarki artış daha belirgindir. Zayıf ışık eğrisi kesikli çizgiyle gösterilir. İki çizgi de örneğin sıcak ucunda sıfıra iner.",
  h: 337,
  param: { label: "Sıcaklık", min: 0, max: 45, step: 5, init: 20, unit: " °C" },
  draw: (temperature) => {
    const point = temperatureRates[temperature / 5];
    const els: El[] = [
      A(60, 250, 510, 250), A(60, 250, 60, 76),
      T(60, 48, "Göreli fotosentez hızı", "e", { bold: true }),
      T(492, 296, "Sıcaklık (°C)", "w", { bold: true }),
      L(60, 326, 87, 326, { tone: "b", dash: true }), T(96, 326, "Zayıf ışık", "e", { tone: "b" }),
      L(285, 326, 312, 326, { tone: "c", bold: true }), T(321, 326, "Güçlü ışık", "e", { tone: "c" }),
    ];
    [0, 20, 40, 60, 80].forEach(rate => {
      els.push(T(42, y(rate), String(rate), "w", { tone: "muted" }));
      if (rate > 0) els.push(L(60, y(rate), 488, y(rate), { tone: "muted", thin: true }));
    });
    [0, 10, 20, 30, 40, 45].forEach(value => els.push(T(x(value), 270, String(value), "c", { tone: "muted" })));
    els.push(
      PL(temperatureRates.map(row => [x(row.temperature), y(row.weak)]), { tone: "b", dash: true, open: true, bold: true }),
      PL(temperatureRates.map(row => [x(row.temperature), y(row.strong)]), { tone: "c", open: true, bold: true }),
      L(x(temperature), 250, x(temperature), y(point.strong), { tone: "ink", thin: true, dash: true }),
      C(x(temperature), y(point.weak), 5, { tone: "b", fill: "b", bold: true }),
      C(x(temperature), y(point.strong), 5, { tone: "c", fill: "c", bold: true }),
    );
    return { els, readout: [`${temperature} °C: zayıf ışıkta ${point.weak}, güçlü ışıkta ${point.strong} göreli birim.`] };
  },
});
