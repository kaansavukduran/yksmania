import "./physicsFrictionDirectionFigures.css";
import { frictionDirectionModes, frictionDirectionSolutionTitle, frictionDirectionTitle } from "../mebiFrictionDirection";
import { circle, pol, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(mode: number) {
  const state = frictionDirectionModes[mode];
  const direction = state.groundForce;
  const shape = state.wheel
    ? [
      circle(v(0, .79), .79, { tone: "ink" }),
      circle(v(0, .79), .58, { tone: "b" }),
      ...[0, 60, 120].map(angle =>
        seg(pol(.58, angle, v(0, .79)), pol(.58, angle + 180, v(0, .79)), { tone: "b", thin: true }),
      ),
    ]
    : [
      poly([v(-.75, 0), v(.88, 0), v(1.02, .19), v(.33, .42), v(-.14, .42), v(-.48, .88), v(-.84, .47)], { tone: "b", fill: "b" }),
      seg(v(-.62, .88), v(-.21, 1.6), { tone: "ink", bold: true }),
    ];
  return {
    els: [
      seg(v(-2.5, 0), v(2.5, 0), { tone: "ink" }),
      ...shape,
      vec(v(-.63, 2.03), v(.73, 2.03), { tone: "b", bold: true }),
      txt(v(.1, 2.53), "Hareket sağa", "c"),
      vec(v(0, -.38), v(direction * 1.52, -.38), { tone: "a", bold: true }),
      txt(v(0, -.98), `Sürtünme ${direction === 1 ? "sağa" : "sola"}`, "c", { bold: true }),
    ],
    readout: [
      `${state.from} sürtünme olmasaydı ${direction === 1 ? "sola" : "sağa"} kaymaya eğilim gösterir.`,
      `Hareket sağa. Yerin uyguladığı statik sürtünme ${direction === 1 ? "sağa" : "sola"}.`,
    ],
  };
}

export const frictionDirectionFigures = {
  [frictionDirectionTitle]: {
    caption: "Hareket her durumda sağa. İtişten frene geçince alttaki sürtünme okunu karşılaştır.",
    alt: "Tekerlek veya ayak üzerinde sabit sağa hareket oku ve temas bölgesinde değişen sürtünme oku.",
    steps: frictionDirectionModes.map(mode => mode.name),
    draw: (_value, step) => draw(step),
  },
  [frictionDirectionSolutionTitle]: {
    caption: "Araç sağa gitmeye devam ederken frenlenen tekerleğe yer sola doğru statik sürtünme uygular.",
    alt: "Frenli tekerlekte hareket oku sağa, yerdeki statik sürtünme oku sola bakıyor.",
    draw: () => draw(1),
  },
} satisfies Record<string, FigureDef>;
