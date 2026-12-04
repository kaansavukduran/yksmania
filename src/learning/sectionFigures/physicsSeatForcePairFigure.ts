import "./physicsSeatForcePairFigure.css";
import { seatForceModes, seatForcePairAt, seatForcePairSolutionTitle, seatForcePairTitle } from "../mebiSeatForcePair";
import { ball, circle, fmt, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function person(x: number, palm: number, facing: number, tone: Tone): El[] {
  return [
    ball(v(x, 1.76), .23, tone),
    seg(v(x, 1.49), v(x, .61), { tone, bold: true }),
    seg(v(x, 1.38), v(palm, 1.25), { tone, bold: true }),
    seg(v(x, .61), v(x + facing * .48, .61), { tone, bold: true }),
    seg(v(x + facing * .48, .61), v(x + facing * .62, .12), { tone, bold: true }),
    seg(v(palm, 1.16), v(palm, 1.39), { tone, bold: true }),
  ];
}

function draw(push: number, mode: number) {
  const { onA, onB } = seatForcePairAt(push, mode);
  const palmGap = onA ? 0 : .49;
  const arrows: El[] = onA ? [
    vec(v(-.04, 2.33), v(-.04 + onA * .083, 2.33), { tone: "b", bold: true }),
    vec(v(.04, 2.33), v(.04 + onB * .083, 2.33), { tone: "a", bold: true }),
  ] : [];
  return {
    els: [
      seg(v(-3.2, 0), v(3.2, 0), { tone: "muted" }),
      seg(v(-2.35, .55), v(-1.15, .55), { tone: "muted", bold: true }),
      seg(v(-2.35, 1.38), v(-2.35, .07), { tone: "muted", bold: true }),
      seg(v(-1.15, .55), v(-1.15, .07), { tone: "muted" }),
      seg(v(1.21, .56), v(2.35, .56), { tone: "muted", bold: true }),
      seg(v(2.35, 1.35), v(2.35, .51), { tone: "muted", bold: true }),
      circle(v(1.95, .36), .36, { tone: "muted" }),
      circle(v(1.20, .16), .16, { tone: "muted" }),
      ...person(-1.78, -palmGap, 1, "b"),
      ...person(1.8, palmGap, -1, "a"),
      ...arrows,
      txt(v(-1.78, -.48), "A", "c"),
      txt(v(1.8, -.48), "B", "c"),
    ],
    readout: onA
      ? [`A’nın avucuna ${fmt(-onA)} N sola. B’nin avucuna ${fmt(onB)} N sağa.`, "Eşit büyüklükteki iki kuvvet ayrı kişilere uygulanıyor."]
      : ["Avuçlar ayrıldı. Bu temas kuvveti çifti sıfır."],
  };
}

export const seatForcePairFigures = {
  [seatForcePairTitle]: {
    caption: "Uygulanan itme kuvvetini değiştir. Eşit iki okun hangi kişinin avucuna ait olduğunu izle.",
    alt: "A sabit koltukta, B tekerlekli sandalyede. Avuçlar temas edince A’ya sola, B’ye sağa kuvvet okları çıkar.",
    steps: seatForceModes.map(mode => mode.name),
    param: { label: "İtme kuvveti", min: 4, max: 16, step: 2, init: 12, unit: " N" },
    draw,
  },
  [seatForcePairSolutionTitle]: {
    caption: "B, A’ya 12 N sola itme uygular. A, B’ye 12 N sağa itme uygular.",
    alt: "Avuçları basan iki kişinin farklı hedeflerine etki eden eşit büyüklükte ve ters yönlü kuvvet okları.",
    draw: () => draw(12, 0),
  },
} satisfies Record<string, FigureDef>;
