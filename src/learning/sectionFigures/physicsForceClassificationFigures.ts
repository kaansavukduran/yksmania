import "./physicsForceClassificationFigures.css";
import { forceContactSolutionTitle, forceContactStates, forceContactTitle } from "../mebiForceClassification";
import { poly, txt, v, vec, type El, type FigureDef } from "./figureKit";

function block(left: number, right: number, tone: "a" | "b"): El {
  return poly([v(left, -.48), v(right, -.48), v(right, .48), v(left, .48)], { tone, fill: tone });
}

function draw(step: number) {
  const current = forceContactStates[step];
  const leftEdge = current.contact ? -1.6 : -2.6;
  const targetEdge = current.contact ? 0 : 1;
  const leftEnd = leftEdge + 1.6;
  const targetCenter = targetEdge + .8;
  const els = [
    block(leftEdge, leftEnd, "b"),
    block(targetEdge, targetEdge + 1.6, "a"),
    txt(v(leftEdge + .8, -1.05), `${current.target} A`, "c"),
    txt(v(targetCenter, -1.05), `${current.target} B`, "c"),
  ];
  if (step === 2) {
    els.push(
      txt(v(leftEnd - .38, 0), "N", "c", { small: true }),
      txt(v(targetEdge + .38, 0), "S", "c", { small: true }),
    );
  }
  if (current.active) {
    const direction = current.contact ? 1 : -1;
    els.push(
      vec(v(targetCenter, .64), v(targetCenter + direction * 1.5, .64), { tone: "c", bold: true }),
      txt(v(targetCenter + direction * .75, 1.3), current.force, "c", { small: true }),
    );
  }
  return { els, readout: [current.observation] };
}

export const forceClassificationFigures = {
  [forceContactTitle]: {
    caption: "Kutuları ve mıknatısları karşılaştır. Ok, yalnız A’nın B’ye uyguladığı kuvveti gösterir.",
    alt: "İki kutu veya iki mıknatısın şeması. Ok varsa B’ye etki eden kuvveti gösterir.",
    steps: forceContactStates.map(item => item.name),
    draw: (_value, step) => draw(step),
  },
  [forceContactSolutionTitle]: {
    caption: "Kutuya artık bastıran el yok. Zıt mıknatıs kutupları ayrı dururken de çekim sürüyor.",
    alt: "Sağdaki S kutbu soldaki N kutbuna doğru çekiliyor. İki mıknatısın arasında boşluk var.",
    draw: () => draw(2),
  },
} satisfies Record<string, FigureDef>;
