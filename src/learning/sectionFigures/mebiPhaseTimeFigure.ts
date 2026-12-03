import { phaseTimeDirections, phaseTimeNumber, phaseTimePoints, phaseTimePower } from "../mebiPhaseTime";
import { circle, seg, v, type El, type FigureDef } from "./figureKit";
import { axes, pad, xtick, ytick } from "./physicsFigures058Kit";

const x = (seconds: number) => seconds / 520;
const y = (temperature: number) => (temperature + 20) * 0.027;

export const mebiPhaseTimeFigure: FigureDef = {
  caption: "100 g saf su, 1 atm. Isıtma veya soğutmayı seç. Net güç arttığında zaman aralıkları kısalır; donma ve kaynama sıcaklıkları aynı kalır.",
  alt: "Sıcaklık-zaman grafiğinde ısıtma soldan sağa yükselir, soğutma soldan sağa düşer. İki grafikte de 0 ve 100 derecede yatay bölgeler var. Güç sürgüsü yalnızca yatay süreyi değiştirir.",
  steps: phaseTimeDirections.map(({ name }) => name),
  param: { label: "Net güç", min: 100, max: 200, step: 50, init: phaseTimePower, unit: " W" },
  draw: (watts, step) => {
    const direction = phaseTimeDirections[step];
    const points = phaseTimePoints(direction.cool, watts);
    const els: El[] = axes(v(0, 0), x(3500), y(144), "t (s)", "°C");
    for (const second of [0, 750, 1500, 2250, 3000]) els.push(...xtick(x(second), 0, String(second)));
    for (const temperature of [0, 100]) {
      els.push(...ytick(0, y(temperature), String(temperature)));
      els.push(seg(v(0, y(temperature)), v(x(3250), y(temperature)), { tone: "muted", dash: true, thin: true }));
    }
    const lengths = [];
    for (let i = 0; i < points.length - 1; i++) {
      const start = points[i];
      const end = points[i + 1];
      const at = v(x(start.seconds), y(start.temperature));
      const to = v(x(end.seconds), y(end.temperature));
      const tone = start.temperature === end.temperature ? "warn" : "a";
      els.push(seg(at, to, { tone, bold: true }), circle(at, 0.055, { tone, fill: tone }));
      if (start.temperature === end.temperature) lengths.push(`${direction.state[i]} ${phaseTimeNumber.format(end.seconds - start.seconds)} s, ${start.temperature} °C`);
    }
    const last = points.at(-1)!;
    els.push(circle(v(x(last.seconds), y(last.temperature)), 0.055, { tone: "a", fill: "a" }));
    els.push(...pad(-0.85, y(156), x(3920), -0.65));
    return { els, readout: [
      `${direction.name} · ${watts} W. ${lengths.join(". ")}.`,
      "Zaman iki yönde de soldan sağa ilerler. Grafik kayıpsız sabit net güç modelidir.",
    ] };
  },
};
