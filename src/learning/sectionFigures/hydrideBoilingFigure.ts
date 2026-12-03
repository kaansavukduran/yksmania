import { hydridePeriods, hydrideSeries, hydrideTemperature } from "../mebiHydrideBoiling";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const tones: Tone[] = ["a", "b", "c"];
const x = (index: number) => 1 + index * 2.1;
const y = (temperature: number) => temperature / 37;
const labelLevels = { 15: -17, 16: 11, 17: -45 } as const;

export const hydrideBoilingFigure: FigureDef = {
  caption: "Grupları birlikte gör veya tek gruba geçip molekül adlarını oku. Kaynama sıcaklıkları yaklaşık 1 atm içindir ve tam dereceye yuvarlatılmıştır.",
  alt: "15, 16 ve 17. grubun hidrürleri. Yatayda 2–5. periyot, düşeyde kaynama sıcaklığı. Gruplar ayrı çizgilerle gösterilir. Yuvarlatılmış değerler hemen alttaki tabloda yer alır.",
  steps: ["Üç grup", ...hydrideSeries.map(({ group }) => `${group}. grup`)],
  draw: (_value, step) => {
    const els: El[] = [
      vec(v(0, y(-115)), v(0, y(117)), { thin: true }),
      vec(v(0, y(-115)), v(8.35, y(-115)), { thin: true }),
      txt(v(0, y(117) + 0.74), "Kaynama (°C)", "e", { small: true }),
      txt(v(4.15, y(-115) - 0.98), "Periyot", "c", { small: true }),
    ];
    for (const tick of [-100, -50, 0, 50, 100]) {
      els.push(seg(v(0, y(tick)), v(7.95, y(tick)), { tone: "muted", thin: true, dash: true }));
      els.push(txt(v(-0.18, y(tick)), hydrideTemperature(tick), "w", { small: true }));
    }
    hydridePeriods.forEach((period, index) => {
      els.push(txt(v(x(index), y(-115) - 0.42), String(period), "c", { small: true }));
    });
    const shown = step === 0 ? hydrideSeries : hydrideSeries.slice(step - 1, step);
    for (const series of shown) {
      const tone = tones[series.group - 15];
      els.push(poly(series.points.map(([, temperature], index) => v(x(index), y(temperature))), { open: true, tone, dash: series.group === 16 }));
      series.points.forEach(([formula, temperature], index) => {
        els.push(circle(v(x(index), y(temperature)), 0.12, { tone, fill: series.group === 17 ? undefined : tone }));
        if (step > 0) els.push(txt(v(x(index), y(temperature) + 0.42), formula, "c", { tone, small: true, bold: true }));
      });
      if (step === 0) {
        const last = series.points[3][1];
        const level = y(labelLevels[series.group]);
        els.push(seg(v(x(3) + 0.15, y(last)), v(x(3) + 0.62, level), { tone, thin: true }));
        els.push(txt(v(x(3) + 0.83, level), `${series.group}`, "e", { tone, small: true, bold: true }));
      }
    }
    return {
      els,
      readout: step === 0 ? ["Sağdaki 15, 16 ve 17 etiketleri çizginin grubunu belirtir. Her grupta 3–5. periyot arasını ve ardından 2. periyottaki ilk noktayı karşılaştır."]
        : shown.map(({ group, points }) => `${group}. grup · ${points.map(([formula, temperature]) => `${formula} ${hydrideTemperature(temperature)} °C`).join(" · ")}`),
    };
  },
};
