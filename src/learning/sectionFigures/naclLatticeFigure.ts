import { naclCellTotals, naclSites } from "../mebiNaClCell";
import { ball, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

type Position = readonly [number, number, number];
const project = ([x, y, z]: Position) => v(1.36 * x + 0.59 * y, 0.48 * y + 1.45 * z);
const limits = [-1, 1] as const;
const cubeEdges = limits.flatMap((a) => limits.flatMap((b): [Position, Position][] => [
  [[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]],
]));

function latticeFrame(step: number) {
  const neighbors = step === 1;
  const sites = neighbors ? naclSites.filter(({ sharedBorders }) => sharedBorders <= 1) : naclSites;
  const els: El[] = cubeEdges.map(([from, to]) => seg(project(from), project(to), { tone: "muted", thin: true }));
  if (neighbors) {
    els.push(...sites.filter(({ sharedBorders }) => sharedBorders === 1)
      .map(({ position }) => seg(v(0, 0), project(position), { tone: "b", dash: true, thin: true })));
  }
  for (const { position, ion, sharedBorders } of sites) {
    const [x, y] = project(position);
    if (ion === "Na⁺") els.push(ball(v(x, y), sharedBorders === 0 ? 0.19 : 0.11, "a"));
    else els.push(poly([v(x + 0.15, y), v(x, y + 0.12), v(x - 0.15, y), v(x, y - 0.12)], { fill: "b", tone: "b" }));
  }
  els.push(txt(v(-2.35, 2.28), " ", "c"), txt(v(2.35, -2.28), " ", "c"));
  return {
    els,
    legend: [{ code: "●", label: "Na⁺", tone: "a" as const }, { code: "◆", label: "Cl⁻", tone: "b" as const }],
    readout: [
      [
        "Küpün noktaları yalnızca örgünün bir tekrarını gösterir.",
        "Merkezdeki Na⁺ için altı Cl⁻ komşu. Dördü yanlarda, ikisi alt ve üstte.",
        `Paylar toplandığında ${naclCellTotals.sodium} Na⁺ ve ${naclCellTotals.chloride} Cl⁻. En sade oran 1:1.`,
      ][step],
    ],
  };
}

export const naclLatticeFigure: FigureDef = {
  caption: "Küpteki iyon konumlarından merkez komşularına ve pay hesabına geç. Nokta ve baklava örgüdeki iki iyon türünü ayırır.",
  alt: "NaCl kübik hücresinde klor iyonları köşe ve yüz ortalarında, sodyum iyonları kenar ortası ve gövde merkezinde. Orta sodyumun altı klor komşusu var.",
  steps: ["Örgünün bir küpü", "Merkezin komşuları", "Hücredeki iyon payı"],
  draw: (_value, step) => latticeFrame(step),
};

export const naclShareFigure: FigureDef = {
  caption: "Köşe sekiz, kenar dört, yüz iki hücre arasında bölüşülür. Gövde merkezindeki iyonun payı birdir.",
  alt: "Dört sodyum ve dört klor iyonu katkısı veren geleneksel küpün konumları.",
  draw: () => latticeFrame(2),
};
