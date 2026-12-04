import { similarity026 } from "../forge026Physics";
import { supportScaledSolutionTitle, supportScalingTitle } from "../mebiSupportScaling";
import { fmt, poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

function cube(x: number, size: number, title: string, label: string, tone: Tone): El[] {
  const d = size * .35;
  const a = x - size / 2;
  const b = x + size / 2;
  return [
    poly([v(a, 0), v(b, 0), v(b, size), v(a, size)], { tone, fill: tone }),
    poly([v(a, size), v(b, size), v(b + d, size + d), v(a + d, size + d)], { tone: "c", fill: "c" }),
    poly([v(b, 0), v(b + d, d), v(b + d, size + d), v(b, size)], { tone, fill: tone }),
    seg(v(x - size / 2 - .1, 0), v(x + size / 2 + d + .1, 0), { tone: "ink", bold: true }),
    txt(v(x + d / 2, -.65), title, "c", { bold: true }),
    txt(v(x + d / 2, -1.3), label, "c", { small: true }),
  ];
}

function supportFrame(scale: number) {
  const { areaFactor, volumeFactor, relativeSupportFactor } = similarity026(scale);
  return {
    els: [...cube(-2.45, 1.05, "X", "Kenar a", "b"), ...cube(1.26, 1.05 * scale, "Y", `Kenar ${fmt(scale)}a`, "warn")],
    readout: [
      `Y’nin kesit alanı X’in ${fmt(areaFactor)} katı, hacmi ve ağırlığı ${fmt(volumeFactor)} katı.`,
      `Y’nin kesit/hacim oranı X’in ${fmt(relativeSupportFactor, 3)} katı.`,
    ],
  };
}

export const supportScalingFigures = {
  [supportScalingTitle]: {
    caption: "Y küpünün kenarını büyüt. Üst kesit alanı ile tüm küpün hacmini karşılaştır.",
    alt: "Aynı taban çizgisindeki iki küpten X sabit. Y küpü seçilen oranda büyür. Üst kesit farklı tondadır.",
    param: { label: "Kenar oranı", min: 1, max: 3, step: .5, init: 2, unit: " kat" },
    draw: supportFrame,
  },
  [supportScaledSolutionTitle]: {
    caption: "Kenar iki, kesit dört, hacim sekiz kat. Kesit/hacim oranı yarıya iner.",
    alt: "X ve Y benzer küpler. Y’nin kenarı X’in iki katı.",
    draw: () => supportFrame(2),
  },
} satisfies Record<string, FigureDef>;
