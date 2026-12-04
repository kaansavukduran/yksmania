import "./physicsGravityPairFigure.css";
import { gravityMassA, gravityMassB, gravityPairAt, gravityPairDistance, gravityPairSolutionTitle, gravityPairTitle } from "../mebiGravityPair";
import { ball, fmt, seg, span, txt, v, vec, type FigureDef } from "./figureKit";

const newtons = (force: number) => `${fmt(force * 1e10, 3)} × 10⁻¹⁰ N`;

function draw(distance: number) {
  const { force, relativeForce } = gravityPairAt(distance);
  const left = -.66 * distance;
  const right = .66 * distance;
  const arrow = relativeForce * 1.08;
  return {
    els: [
      ball(v(left, 0), .46, "b"),
      ball(v(right, 0), .66, "a"),
      seg(v(left, .46), v(left, .98), { tone: "muted", thin: true, dash: true }),
      seg(v(right, .66), v(right, .98), { tone: "muted", thin: true, dash: true }),
      vec(v(left, 1.02), v(left + arrow, 1.02), { tone: "ink", thin: true }),
      vec(v(right, 1.02), v(right - arrow, 1.02), { tone: "ink", thin: true }),
      txt(v(left, 1.82), `A · ${gravityMassA} kg`, "c"),
      txt(v(right, 1.82), `B · ${gravityMassB} kg`, "c"),
      ...span(v(left, -.95), v(right, -.95), `d = ${fmt(distance)} m`, -1),
    ],
    readout: [
      `Merkezler ${fmt(distance)} m uzakta. A sağa, B sola çekilir.`,
      `Her cismin çekim kuvveti ${newtons(force)}. İlk değerin yüzde ${fmt(100 * relativeForce, 1)}’i.`,
    ],
  };
}

export const gravityPairFigures = {
  [gravityPairTitle]: {
    caption: "Merkezlerin aralığını değiştir. Eşit iki kuvvet oku birbirine doğru bakar ve uzaklık arttıkça kısalır.",
    alt: "A ve B kürelerinin merkezleriyle hizalanan eşit uzunlukta iki ok birbirine doğru bakıyor. Merkez aralığı altta yazıyor.",
    param: gravityPairDistance,
    draw,
  },
  [gravityPairSolutionTitle]: {
    caption: "Aralık 4 m olduğunda her çekim kuvveti, 2 m’deki değerin dörtte biri.",
    alt: "İki ayrı cisme ait kuvvetin büyüklüğü eşit. Merkezler arası uzaklık 4 metre.",
    draw: () => draw(4),
  },
} satisfies Record<string, FigureDef>;
