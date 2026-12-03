import { boilingPressureRows, degreesTR } from "../mebiBoilingPressure";
import { circle, poly, seg, v, type FigureDef } from "./figureKit";
import { axes, pad, xtick, ytick } from "./physicsFigures058Kit";

const pressureX = (pressure: number) => (pressure - 640) * 0.047;
const temperatureY = (temperature: number) => (temperature - 95) * 0.63;

export const boilingExternalPressureFigure: FigureDef = {
  caption: "Dış basıncı değiştir. Grafik 640 mmHg ve 95 °C’den başlar. Noktalar saf suyun kaynama eşiğini gösterir.",
  alt: "Yatay eksen dış basınç, düşey eksen kaynama sıcaklığı. 660, 700, 720 ve 760 mmHg noktalarında sıcaklık yükselir. Seçili basınçtan kaynama sıcaklığına kesikli kılavuz uzanır.",
  steps: boilingPressureRows.map(({ pressure }) => `${pressure} mmHg`),
  draw: (_value, step) => {
    const selected = boilingPressureRows[step];
    const x = pressureX(selected.pressure);
    const y = temperatureY(selected.temperature);
    const els = axes(v(0, 0), pressureX(780), temperatureY(101), "mmHg", "°C");
    for (const p of [640, 680, 720, 760]) els.push(...xtick(pressureX(p), 0, String(p)));
    for (const t of [95, 97, 99, 101]) els.push(...ytick(0, temperatureY(t), String(t)));
    els.push(poly(boilingPressureRows.map(({ pressure, temperature }) => v(pressureX(pressure), temperatureY(temperature))),
      { tone: "muted", open: true, dash: true }));
    for (const row of boilingPressureRows) {
      const tone = row === selected ? "warn" : "muted";
      els.push(circle(v(pressureX(row.pressure), temperatureY(row.temperature)), 0.1, { tone, fill: tone }));
    }
    els.push(seg(v(x, 0), v(x, y), { tone: "warn", dash: true }), seg(v(x, y), v(0, y), { tone: "warn", dash: true }));
    els.push(...pad(-0.9, temperatureY(102), pressureX(795), -0.72));
    return {
      els,
      readout: [`${selected.pressure} mmHg’de saf su yaklaşık ${degreesTR.format(selected.temperature)} °C’de kaynar.`],
    };
  },
};
