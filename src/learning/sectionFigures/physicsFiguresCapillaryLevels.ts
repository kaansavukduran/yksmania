import { capillaryLevelsFor, capillaryLevelsSolutionTitle, capillaryLevelsTitle, capillaryModes, capillaryRadii } from "../mebiCapillaryLevels";
import { fmt, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

function levelsFrame(mode: number) {
  const liquid = capillaryModes[mode];
  const levels = capillaryLevelsFor(mode);
  const reservoir = 0;
  const bottom = -2.1;
  const top = 3.62;
  const sides = [-3.5, 3.5];
  const tubes = capillaryRadii.map((radius, i) => ({ x: i === 0 ? -1.7 : 1.7, half: radius * .54 }));
  const edges = [sides[0], ...tubes.flatMap(({ x, half }) => [x - half, x + half]), sides[1]];
  const els: El[] = [
    poly([v(sides[0], 1.2), v(sides[0], bottom), v(sides[1], bottom), v(sides[1], 1.2)], { tone: "ink", open: true, bold: true }),
  ];
  for (let index = 0; index < edges.length; index += 2) {
    const left = edges[index];
    const right = edges[index + 1];
    els.push(poly([v(left, bottom), v(right, bottom), v(right, reservoir), v(left, reservoir)], { tone: liquid.tone, fill: liquid.tone, bare: true }));
  }
  for (const [index, { x, half }] of tubes.entries()) {
    const level = levels[index] * .107;
    const bend = Math.sign(level) * .2;
    const meniscus = [-1, -.75, -.5, 0, .5, .75, 1].map(offset => v(x + offset * half, level + bend * offset ** 2));
    els.push(poly([v(x - half, bottom), v(x + half, bottom), ...[...meniscus].reverse()], { tone: liquid.tone, fill: liquid.tone, bare: true }));
    els.push(poly(meniscus, { tone: liquid.tone, open: true, bold: true }));
    els.push(seg(v(x - half, -1.75), v(x - half, top), { tone: "ink", bold: true }), seg(v(x + half, -1.75), v(x + half, top), { tone: "ink", bold: true }));
    els.push(txt(v(x, -2.67), `r = ${fmt(capillaryRadii[index])} mm`, "c", { bold: true }));
    els.push(txt(v(x, -3.31), `h ≈ ${fmt(levels[index], 2)} mm`, "c", { tone: liquid.tone, small: true }));
  }
  els.push(seg(v(sides[0], reservoir), v(sides[1], reservoir), { tone: "ink", dash: true, thin: true }));
  els.push(txt(v(0, 4.17), liquid.label, "c", { bold: true }));
  els.push(txt(v(0, 3.62), `θ = ${liquid.angle}°`, "c", { small: true }));
  return {
    els,
    readout: levels.map((level, index) => {
      const condition = level > 0 ? "yükselir" : level < 0 ? "alçalır" : "dış sıvı düzeyiyle eşit";
      return `${fmt(capillaryRadii[index])} mm yarıçap: h ≈ ${fmt(level, 2)} mm, ${condition}.`;
    }),
  };
}

export const capillaryLevelFigures = {
  [capillaryLevelsTitle]: {
    caption: "Üç temas durumunu karşılaştır. Kesik çizgi dış sıvı düzeyidir. Boru genişlikleri görünürlük için büyütülür, düşey fark aynı ölçekle çizilir.",
    alt: "İki dik borunun yarıçapları 0,5 ve 1 mm. Su, 90° sınırı ve cıva örneklerinde sıvı düzeyi dış çizgiye göre değişir.",
    steps: capillaryModes.map(mode => mode.label),
    draw: (_value, step) => levelsFrame(step),
  },
  [capillaryLevelsSolutionTitle]: {
    caption: "Su için boru yarıçapı 0,5 mm’den 1 mm’ye çıkınca yükselme 28,8 mm’den 14,4 mm’ye iner.",
    alt: "Sol ince boruda su, sağ geniş boruya göre iki kat yükselmiş. Kesik çizgi dış sıvı düzeyidir.",
    draw: () => levelsFrame(0),
  },
} satisfies Record<string, FigureDef>;
