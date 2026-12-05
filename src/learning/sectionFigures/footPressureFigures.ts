import { footCases, footPressureExampleTitle, footPressureTitle, footWeight, oneSoleArea, supportedBodyPressure } from "../footPressure";
import { fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function foot(center: number, onGround: boolean, area: number) {
  const startY = onGround ? 0 : .51;
  const width = Math.sqrt(area / oneSoleArea);
  const outline = [
    v(center - .39 * width, startY), v(center + .42 * width, startY),
    v(center + .56 * width, startY + .1), v(center + .36 * width, startY + .27),
    v(center - .06 * width, startY + .29), v(center - .28 * width, startY + .38),
  ];
  const elements: El[] = [
    seg(v(center - .19 * width, startY + .27), v(center - .19 * width, startY + .98), { tone: onGround ? "a" : "muted", bold: true }),
    poly(outline, { tone: onGround ? "a" : "muted", fill: onGround ? "a" : "muted" }),
  ];
  if (onGround) elements.push(seg(v(center - .39 * width, 0), v(center + .42 * width, 0), { tone: "c", bold: true }));
  return elements;
}

function draw(soleSquareCentimetres: number, index: number) {
  const { feet } = footCases[index];
  const soleArea = soleSquareCentimetres / 10_000;
  const model = supportedBodyPressure(feet, soleArea);
  const arrowLength = 1.11 / feet;
  return {
    els: [
      seg(v(-2.1, 0), v(2.1, 0), { tone: "muted" }),
      ...foot(-.94, true, soleArea),
      ...foot(.94, feet === 2, soleArea),
      ...[-.94, ...(feet === 2 ? [.94] : [])].map(x =>
        vec(v(x, -.19), v(x, -.19 - arrowLength), { tone: "warn" }),
      ),
      txt(v(0, 1.92), `Toplam dik kuvvet ${footWeight} N`, "c", { bold: true }),
      txt(v(0, -1.64), `Temas: ${fmt(model.contactArea, 3)} m²`, "c", { small: true }),
      txt(v(0, -2.06), `Ortalama: ${fmt(model.pressure, 0)} Pa`, "c", { bold: true, tone: "c" }),
    ],
    readout: [`${feet} ayak zeminde. Dik kuvvet ${model.weight} N. Toplam temas alanı ${fmt(model.contactArea, 3)} m². Ortalama basınç ${fmt(model.pressure, 0)} Pa.`],
  };
}

export const footPressureFigures = {
  [footPressureTitle]: {
    caption: "Duruşu seç ve tek tabanın etkin temas alanını değiştir. Oklar zemine aktarılan kuvveti gösterir.",
    alt: "Durgun kişi için iki ayakkabıdan biri kaldırılabilir. Yalnız zemindeki ayakkabılar kuvvet taşır, toplam kuvvet sabit kalır.",
    steps: footCases.map(item => item.label),
    param: { label: "Bir tabanın temas alanı", unit: " cm²", min: 60, max: 180, step: 30, init: 120 },
    draw,
  },
  [footPressureExampleTitle]: {
    caption: "Tek taban 120 cm². Bir ayak havaya kalkınca o taban toplam temas alanından çıkıyor.",
    alt: "600 newton ağırlık önce iki eş tabanda, sonra tek tabanda. İki durum için temas alanı ve ortalama basınç ayrı görünür.",
    steps: footCases.map(item => item.label),
    draw: (_unused, step) => draw(oneSoleArea * 10_000, step),
  },
} satisfies Record<string, FigureDef>;
