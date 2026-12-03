import { airTempLabel, normalAirBoiling, pureGasPhase } from "../mebiAirDistillation";
import { circle, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const left = -205;
const right = -175;
const x = (temperature: number) => (temperature - left) / 3;
const rows: { y: number; tone: Tone }[] = [{ y: 1.64, tone: "b" }, { y: 0.55, tone: "c" }];

export const mebiAirDistillationFigure: FigureDef = {
  caption: "Sıcaklığı değiştirip iki ayrı saf maddenin normal kaynama sınırını geç. Isıtma ve soğutma adımları karışımdaki göreli uçuculuğu anlatır.",
  alt: "Ortak sıcaklık çizgisinde azotun kaynama sınırı solda, oksijeninki sağda. Sıcaklık işareti her iki saf maddenin hangi fazda olduğunu değiştirebilir.",
  steps: ["Sıvı hava ısınırken", "Gaz hava soğurken"],
  param: { label: "Sıcaklık", min: left, max: right, step: 0.1, init: -190, unit: " °C" },
  draw: (temperature, step) => {
    const els: El[] = [
      vec(v(step === 0 ? 0.15 : 9.85, 2.62), v(step === 0 ? 9.85 : 0.15, 2.62), { tone: "a" }),
      txt(v(5, 2.98), step === 0 ? "Isıtma yönü" : "Soğutma yönü", "c", { bold: true, small: true }),
      txt(v(5, -1.49), "Sıcaklık (°C)", "c", { small: true }),
      seg(v(0, -0.23), v(10, -0.23), { thin: true, tone: "muted" }),
    ];
    for (const tick of [-205, -200, -190, -180, -175]) {
      els.push(seg(v(x(tick), -0.23), v(x(tick), -0.4), { thin: true, tone: "muted" }));
      els.push(txt(v(x(tick), -0.65), airTempLabel(tick), "c", { small: true }));
    }
    normalAirBoiling.forEach(({ formula, temperature: threshold }, index) => {
      const row = rows[index];
      els.push(seg(v(0, row.y), v(x(threshold), row.y), { tone: row.tone, bold: true }));
      els.push(seg(v(x(threshold), row.y), v(10, row.y), { tone: row.tone, dash: true }));
      els.push(txt(v(-0.31, row.y), formula, "w", { tone: row.tone, bold: true }));
      els.push(circle(v(x(threshold), row.y), 0.12, { tone: row.tone, fill: row.tone }));
      els.push(txt(v(x(threshold), row.y + 0.37), airTempLabel(threshold), "c", { small: true, tone: row.tone }));
    });
    els.push(seg(v(x(temperature), -0.12), v(x(temperature), 2.12), { tone: "warn", dash: true, bold: true }));
    return {
      els,
      readout: [
        `${airTempLabel(temperature)} °C · ${normalAirBoiling.map(({ formula, temperature: threshold }) => `${formula}: ${pureGasPhase(temperature, threshold)}`).join(" · ")}.`,
        "Düz çizgi saf maddenin sıvı, kesikli çizgi gaz bölgesidir. Dikey çizgi seçilen sıcaklıktır.",
        step === 0 ? "Sıvı hava ısınırken buhar, daha uçucu N₂ bakımından zenginleşir." : "Gaz karışımı soğurken ilk sıvı, O₂ bakımından zenginleşir.",
      ],
    };
  },
};
