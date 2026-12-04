import "./physicsForceResultantFigures.css";
import { fixedRightForce, forceResultantAt, forceResultantModes, forceResultantSolutionTitle, forceResultantTitle } from "../mebiForceResultant";
import { fmt, poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function arrow(startY: number, force: number, tone: Tone) {
  if (force === 0) return [];
  return [vec(v(0, startY), v(force * .16, startY), { tone, bold: true })];
}

function block(centerY: number, tone: Tone): El {
  return poly([
    v(-.65, centerY - .39), v(.65, centerY - .39),
    v(.65, centerY + .39), v(-.65, centerY + .39),
  ], { tone, fill: tone });
}

const directed = (magnitude: number, unit: string) =>
  magnitude === 0 ? `0 ${unit}` : `${fmt(Math.abs(magnitude))} ${unit} ${magnitude > 0 ? "sağa" : "sola"}`;

function draw(force: number, step: number) {
  const { secondForce, net, acceleration } = forceResultantAt(force, step === 1);
  return {
    els: [
      block(1.13, "muted"),
      ...arrow(1.28, fixedRightForce, "b"),
      ...arrow(.99, secondForce, "a"),
      txt(v(0, 1.98), "Uygulanan kuvvetler", "c", { bold: true }),
      txt(v(0, .35), `8 N sağa, ${directed(secondForce, "N")}`, "c", { small: true }),
      block(-.78, "muted"),
      ...arrow(-.78, net, "c"),
      txt(v(0, -1.58), `Net ${directed(net, "N")}`, "c", { bold: true }),
    ],
    readout: [
      `Aynı kutuya 8 N sağa ve ${directed(secondForce, "N")} uygulanıyor.`,
      `Bileşke ${directed(net, "N")}. İvme ${directed(acceleration, "m/s²")}.`,
    ],
  };
}

export const forceResultantFigures = {
  [forceResultantTitle]: {
    caption: "İkinci kuvvetin yönünü ve büyüklüğünü değiştir. Alttaki ok aynı kutudaki toplam etkiyi gösterir.",
    alt: "Üstte aynı kutuya uygulanan iki yatay ok, altta bunların yerine bileşke okunun çizildiği aynı kutu.",
    param: { label: "İkinci kuvvet", min: 2, max: 12, step: 1, init: 5, unit: " N" },
    steps: forceResultantModes,
    draw,
  },
  [forceResultantSolutionTitle]: {
    caption: "8 N sağa ve 8 N sola aynı kutuyu etkiliyor. Net yatay kuvvet ve ivme sıfır.",
    alt: "Üstte eşit uzunlukta iki zıt kuvvet oku var. Altta net kuvvet sıfır ve bileşke oku yok.",
    draw: () => draw(8, 1),
  },
} satisfies Record<string, FigureDef>;
