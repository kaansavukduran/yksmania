import { colorLensRadius, coloredFoci, lensColorsSolutionTitle, lensColorsTitle } from "../mebiLensColors";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";
import "./mebiLensColors.css";

const bands = [
  { id: "red", label: "Kırmızı", tone: "warn" },
  { id: "violet", label: "Mor", tone: "b" },
] as const;
const positions = ["Yalnız kırmızı", "Yalnız mor", "İki renk birlikte"];
const fmt = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

function lightBands(_: number, step: number) {
  const focus = step === 2 ? bands : [bands[step] ?? bands[0]];
  const x = (value: number) => 170 + 20 * value;
  const y = (value: number) => 207 - 20 * value;
  const edgeHeight = 3.4;
  const edge = (h: number) => 0.24 + Math.sqrt(colorLensRadius ** 2 - h ** 2) - Math.sqrt(colorLensRadius ** 2 - edgeHeight ** 2);
  const profile = [-1, 1].flatMap(side => Array.from({ length: 35 }, (_, i) => {
    const height = side * edgeHeight * (1 - 2 * i / 34);
    return [x(side * edge(height)), y(height)] as [number, number];
  }));
  return {
    els: [
      T(266, 26, positions[step] ?? positions[0], "c", { bold: true }),
      L(x(-5.8), y(0), x(15.7), y(0), { tone: "muted", dash: true }),
      PL(profile, { tone: "ink", fill: "b", bold: true }),
      ...[-2, 2].map(h => A(x(-5.2), y(h), x(0), y(h), "ink")),
      ...focus.flatMap(({ id, tone }) => {
        const f = coloredFoci[id];
        return [
          ...[-2, 2].map(h => A(x(0), y(h), x(15), y(h * (1 - 15 / f)), tone, { bold: true })),
          C(x(f), y(0), 4, { tone, fill: tone }),
          L(x(f), y(-0.4), x(f), y(-2.1), { tone, dash: true, thin: true }),
        ];
      }),
      T(x(0), y(-3.7), "Mercek", "c", { bold: true }),
      ...focus.map(({ id, label, tone }) => {
        const f = coloredFoci[id];
        return T(266, id === "red" ? 366 : 407, `${label} odağı: ${fmt(f)} cm`, "c", { tone, bold: true });
      }),
    ],
    readout: [
      ...focus.map(({ id, label }) => `${label} ışığın odak uzaklığı ${fmt(coloredFoci[id])} cm.`),
      ...(focus.length === 2 ? [`İki odak arası ${fmt(coloredFoci.red - coloredFoci.violet)} cm.`] : []),
    ],
  };
}

export const lensColorsFigures = {
  [lensColorsTitle]: mk({
    caption: "Kırmızı ve mor ışını sırayla, sonra birlikte aç. Camın örnek indisleri renk farkı kolay görülsün diye seçilmiştir.",
    alt: "Yakınsak mercek iki paralel ışını kırıyor. Kırmızı odak 12 santimetre, mor odak yaklaşık 10,71 santimetre uzaklıkta.",
    steps: positions,
    h: 438,
    draw: lightBands,
  }),
  [lensColorsSolutionTitle]: mk({
    caption: "İki odak çıkış tarafında. Mor, kırmızıdan yaklaşık 1,29 cm daha yakın.",
    alt: "Mor ve kırmızı ışınların eksen üzerinde yaklaşık 1,29 santimetre arayla birleştiği iki nokta.",
    h: 438,
    draw: () => lightBands(0, 2),
  }),
};
