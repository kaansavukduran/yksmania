import { lampPhotometryCases, lampPhotometryExampleTitle, lampPhotometryTitle } from "../mebiLampPhotometry";
import { C, L, R, T, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

function comparison(step: number) {
  const mode = lampPhotometryCases[step] ?? lampPhotometryCases[0];
  const rows = [
    { label: "Elektrik gücü", unit: "W", values: mode.lamps.map((lamp) => lamp.watts), max: 60 },
    { label: "Toplam ışık akısı", unit: "lm", values: mode.lamps.map((lamp) => lamp.lumens), max: 800 },
  ];
  return {
    els: [
      ...mode.lamps.flatMap((lamp, index) => {
        const x = index === 0 ? 134 : 398;
        const tone: Tone = index === 0 ? "a" : "b";
        return [C(x, 42, 19, { tone, fill: "muted" }), L(x - 11, 63, x + 11, 63, { tone, bold: true }), T(x, 88, lamp.name, "c", { bold: true })];
      }),
      ...rows.flatMap((row, index) => {
        const y = 130 + index * 130;
        return [
          T(266, y, row.label, "c", { bold: true }),
          ...row.values.flatMap((value, lampIndex) => {
            const x = lampIndex === 0 ? 134 : 398;
            const tone: Tone = lampIndex === 0 ? "a" : "b";
            return [
              R(x - 88, y + 23, x + 88, y + 44, { tone: "muted" }),
              R(x - 88, y + 23, x - 88 + 176 * value / row.max, y + 44, { tone, fill: tone }),
              T(x, y + 74, `${value} ${row.unit}`, "c", { tone, bold: true }),
            ];
          }),
        ];
      }),
    ],
    readout: [mode.detail],
  };
}

export const mebiLampPhotometryFigures = {
  [lampPhotometryTitle]: mk({
    caption: "Önce gücü, sonra toplam akıyı eşit tut. Her satır iki lambayı kendi ortak ölçeğinde karşılaştırır.",
    alt: "Yan yana iki lamba. İlk çubuk satırında watt, ikinci satırda lümen değerleri yazılı. Her çubuk aynı satırdaki miktara göre doluyor.",
    steps: lampPhotometryCases.map(({ label }) => label),
    h: 367,
    draw: (_, step) => comparison(step),
  }),
  [lampPhotometryExampleTitle]: mk({
    caption: "İki lamba 6 W çekiyor. Lümen çubukları 360 ile 600 arasındaki farkı gösteriyor.",
    alt: "İki güç çubuğu eşit uzunlukta, 600 lümen çubuğu 360 lümen çubuğundan daha uzun.",
    h: 367,
    draw: () => comparison(0),
  }),
};
