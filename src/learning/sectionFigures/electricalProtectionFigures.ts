import { electricalProtectionCases, electricalProtectionExampleTitle, electricalProtectionTitle, heatingRatio } from "../electricalProtection";
import { formatOhmMeasurement as f } from "../ohmFixedResistance";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const frame = (left: number, bottom: number, right: number, top: number, tone: Tone = "ink") =>
  poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { tone });

const earth = (x: number, y: number): El[] => [
  seg(v(x - .49, y), v(x + .49, y), { tone: "a" }),
  seg(v(x - .31, y - .19), v(x + .31, y - .19), { tone: "a" }),
  seg(v(x - .15, y - .37), v(x + .15, y - .37), { tone: "a" }),
];

const shock: El[] = [
  txt(v(-2.15, 2.22), "Temas", "c", { bold: true }),
  vec(v(-3.26, 1.48), v(-1.22, 1.48), { tone: "warn", bold: true }),
  circle(v(0, 2.22), .37),
  seg(v(0, 1.85), v(0, .55)),
  seg(v(-1.22, 1.48), v(1.08, 1.48)),
  seg(v(0, .55), v(-.52, -.51)),
  seg(v(0, .55), v(.56, -.51)),
  vec(v(-1.07, 1.48), v(0, 1.48), { tone: "warn", bold: true }),
  vec(v(0, 1.34), v(0, .62), { tone: "warn", bold: true }),
  vec(v(0, .56), v(-.5, -.48), { tone: "warn", bold: true }),
  seg(v(-3, -.55), v(3, -.55)),
  ...earth(-.5, -.55),
  txt(v(2.34, .25), "Akım yolu", "c", { bold: true, tone: "warn" }),
];

function heat(factor: number): El[] {
  const loss = heatingRatio(factor);
  return [
    txt(v(-2.10, 2.59), "İlk akım", "c", { bold: true }),
    txt(v(2.10, 2.59), `${f(factor)} kat akım`, "c", { bold: true }),
    vec(v(-3.33, 1.83), v(-.83, 1.83), { tone: "a", bold: true }),
    vec(v(.83, 1.83), v(3.33, 1.83), { tone: "warn", bold: true }),
    frame(-3.16, -.58, -1.04, -.09, "a"),
    poly([v(.98, -.58), v(3.1, -.58), v(3.1, -.58 + loss * .49), v(.98, -.58 + loss * .49)], { tone: "warn", fill: "warn" }),
    txt(v(-2.10, -1.09), "1 birim ısı gücü", "c", { small: true, tone: "a", bold: true }),
    txt(v(2.10, -1.09), `${f(loss)} birim ısı gücü`, "c", { small: true, tone: "warn", bold: true }),
  ];
}

const grounding: El[] = [
  frame(-2.43, -.15, 2.43, 1.66),
  txt(v(0, 2.26), "Metal gövde", "c", { bold: true }),
  vec(v(-3.7, 1.08), v(-1.71, 1.08), { tone: "warn", bold: true }),
  txt(v(-1.09, .54), "Arıza", "c", { bold: true, tone: "warn" }),
  seg(v(-1.72, 1.08), v(-.65, -.15), { tone: "warn", dash: true }),
  circle(v(-.65, -.15), .11, { tone: "a", fill: "a" }),
  vec(v(-.65, -.18), v(-.65, -1.16), { tone: "a", bold: true }),
  ...earth(-.65, -1.19),
  txt(v(1.43, -.82), "Koruma yolu", "c", { bold: true, tone: "a" }),
];

const devices: El[] = [
  txt(v(-2.05, 2.42), "Fazla akım", "c", { bold: true, tone: "warn" }),
  txt(v(2.05, 2.42), "Akım farkı", "c", { bold: true, tone: "b" }),
  vec(v(-2.05, 1.90), v(-2.05, .97), { tone: "warn" }),
  vec(v(2.05, 1.90), v(2.05, .97), { tone: "b" }),
  frame(-3.85, -.18, -.25, .88, "warn"),
  frame(.25, -.18, 3.85, .88, "b"),
  txt(v(-2.05, .35), "Sigorta", "c", { bold: true }),
  txt(v(2.05, .35), "Kaçak akım koruması", "c", { small: true, bold: true }),
  vec(v(-2.05, -.37), v(-2.05, -1.16), { tone: "warn" }),
  vec(v(2.05, -.37), v(2.05, -1.16), { tone: "b" }),
  txt(v(0, -1.58), "Koruma devreyi keser", "c", { bold: true }),
];

const protectionDiagrams = [shock, heat(2), grounding, devices];

export const electricalProtectionFigures = {
  [electricalProtectionTitle]: {
    caption: "Arıza yolunu ve korumanın hangi değişikliği algıladığını sırayla izle.",
    alt: "Çarpılma ve ısınma örneklerinin ardından koruyucu topraklama yolu ile iki farklı koruma algısı gösterilir.",
    steps: electricalProtectionCases.map(item => item.title),
    draw: (_value, step) => ({
      els: protectionDiagrams[step],
      readout: [electricalProtectionCases[step].reading],
    }),
  },
  [electricalProtectionExampleTitle]: {
    caption: "Akım oranı değişirken aynı kabloda ısı gücünü iki sütunla karşılaştır.",
    alt: "İlk akım ve yeni akım için aynı dirençte harcanan ısı gücünü gösteren sütunlar.",
    param: { label: "Yeni akımın ilk akıma oranı", unit: " kat", min: 1, max: 2, step: .5, init: 2 },
    draw: (factor) => ({
      els: heat(factor),
      readout: [`${f(factor)} kat akımda ısı gücü ${f(heatingRatio(factor))} kat olur.`],
    }),
  },
} satisfies Record<string, FigureDef>;
