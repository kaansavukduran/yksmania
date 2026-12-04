import { formatOhmMeasurement as f } from "../ohmFixedResistance";
import { seriesCellPolarity, seriesBulbResistance, seriesCellModes, seriesCellPolarityExampleTitle, seriesCellPolarityTitle } from "../seriesCellPolarity";
import { battery, resistor } from "./circuitElements";
import { poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(mode: number, thirdVolts: number) {
  const { cells, emf, current, power, closed } = seriesCellPolarity(mode, thirdVolts);
  const left = -4.36;
  const right = 4.36;
  const dx = (right - left) / cells.length;
  const flowDirection = Math.sign(current);
  return {
    els: [
      ...(closed ? [poly([v(left, 0), v(left, 2.12), v(-2.3, 2.12)], { open: true })] : [
        poly([v(left, 0), v(left, 2.12), v(-3.78, 2.12)], { open: true }),
        seg(v(-3.78, 2.12), v(-3.31, 2.47)),
        seg(v(-2.98, 2.12), v(-2.3, 2.12)),
      ]),
      ...resistor(v(-2.3, 2.12), v(2.3, 2.12), ""),
      poly([v(2.3, 2.12), v(right, 2.12), v(right, 0)], { open: true }),
      txt(v(0, 2.77), `Lamba · ${seriesBulbResistance} Ω`, "c", { small: true, bold: true }),
      ...cells.flatMap((value, index) => {
        const a = v(left + index * dx, 0);
        const b = v(left + (index + 1) * dx, 0);
        const center = (a[0] + b[0]) / 2;
        return [
          ...battery(value > 0 ? a : b, value > 0 ? b : a, ""),
          txt(v(center, -1.26), `${value < 0 ? "−" : "+"}${f(Math.abs(value))} V`, "c", { small: true }),
          ...(flowDirection === 0 ? [] : [
            vec(v(center - flowDirection * .4, -2.1), v(center + flowDirection * .4, -2.1), { tone: "a" as const, bold: true }),
          ]),
        ];
      }),
      txt(v(0, -2.74), flowDirection === 0 ? "Akım yok" : `Ortak akım ${f(Math.abs(current))} A`, "c", { small: true, bold: true }),
    ],
    readout: [
      `Net EMK ${f(emf)} V. İşaretli akım ${f(current)} A. Lamba gücü ${f(power)} W.`,
      !closed ? "Yol açık. EMK var, devre akımı sıfır."
        : flowDirection === 0 ? "İki yönün EMK değerleri dengelendi."
        : flowDirection > 0 ? (mode === 0 ? "Akım tek pilin desteklediği yönde." : "Akım ilk iki pilin desteklediği yönde.")
        : "Akım ters bağlanan üçüncü pilin desteklediği yönde.",
      ...(cells.length < 3 ? ["Üçüncü pil bu düzende bağlı değil."] : []),
    ],
  };
}

export const seriesCellPolarityFigures = {
  [seriesCellPolarityTitle]: {
    caption: "Pil sayısını veya üçüncü pilin işaretini değiştir. Aynı akımın her pilin altındaki yönünü oku.",
    alt: "Seri lamba ve bir, iki veya üç üreteç. Üçüncü kaynak ters çevrildiğinde uzun ve kısa plakalar yer değiştirir. Ortak akımın okları aynı yöne bakar.",
    steps: [...seriesCellModes],
    param: { label: "Üçüncü pilin EMK’si", unit: " V", min: 1.5, max: 4.5, step: .5, init: 3 },
    draw: (thirdVolts, step) => draw(step, thirdVolts),
  },
  [seriesCellPolarityExampleTitle]: {
    caption: "Üçüncü pil ters ve 4 V. Net EMK seçilen yönde −1 V.",
    alt: "İki artı katkı 1,5 V, bir eksi katkı 4 V. Net akım okları sola yönelir ve bütün kaynaklarda aynı büyüklüktedir.",
    draw: () => draw(3, 4),
  },
} satisfies Record<string, FigureDef>;
