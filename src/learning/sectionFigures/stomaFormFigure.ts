import stomataMicrograph from "../../assets/open-closed-stomata-cc-by.webp";
import { guardCellDetailSteps, poreMicrographTitle } from "../stomaFormEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const xMid = 167;
const outer: [number, number][] = [[162, 86], [104, 80], [72, 115], [64, 166], [79, 216], [118, 239], [159, 223]];
const inner: [number, number][] = [[159, 223], [127, 199], [116, 163], [129, 123], [162, 86]];
const vacuum: [number, number][] = [[126, 106], [104, 111], [89, 145], [89, 181], [103, 206], [119, 206], [103, 171], [109, 135]];
const mirror = (points: [number, number][], side: 1 | -1): [number, number][] =>
  points.map(([x, y]) => [xMid + side * (x - xMid), y]);

function label(x: number, y: number, xLabel: number, yLabel: number, text: string, tone: Tone = "ink") {
  return [
    L(x, y, xLabel - 9, yLabel, { tone: "muted", thin: true }),
    T(xLabel, yLabel, text, "e", { tone, bold: true }),
  ];
}

export function guardCellPair(opening: number, highlightWalls: boolean): El[] {
  const relaxedOutside = [xMid, 142, 123, 117, 126, 146, xMid];
  const shift = (x: number, relaxedX: number) => relaxedX + (x - relaxedX) * opening;
  const innerWall = inner.map(([x, y]): [number, number] => [shift(x, xMid), y]);
  const outerWall = outer.map(([x, y], index): [number, number] => [shift(x, relaxedOutside[index]), y]);
  const organelle = ([x, y]: [number, number]): [number, number] => [shift(x, Math.min(158, x + 43)), y];
  const vacuoleShape = vacuum.map(organelle).map(([x, y]): [number, number] =>
    [x, 161 + (y - 161) * (0.84 + 0.16 * opening)],
  );
  const els: El[] = [
    S([[36, 45], [88, 30], [128, 51], [96, 77], [66, 115], [37, 113], [23, 78]], { tone: "muted", fill: "muted" }),
    S([[220, 40], [267, 35], [298, 52], [303, 100], [268, 111], [228, 76]], { tone: "muted", fill: "muted" }),
    S([[27, 218], [64, 209], [84, 239], [110, 252], [96, 285], [48, 291], [22, 266]], { tone: "muted", fill: "muted" }),
    S([[241, 251], [265, 216], [293, 216], [308, 250], [287, 282], [247, 283]], { tone: "muted", fill: "muted" }),
  ];
  for (const direction of [1, -1] as const) {
    els.push(S(mirror([...outerWall, ...innerWall.slice(1, -1)], direction), { tone: "a", fill: "a" }));
    els.push(S(mirror(innerWall, direction), { tone: highlightWalls ? "warn" : "a", bold: true, open: true }));
    els.push(S(mirror(outerWall, direction), { tone: highlightWalls ? "ink" : "a", thin: true, open: true }));
    els.push(S(mirror(vacuoleShape, direction), { tone: "b", fill: "b" }));
    const [cx, cy] = mirror([organelle([126, 180])], direction)[0];
    els.push(C(cx, cy, 7, { tone: "ink", fill: "muted" }));
    for (const [x, y] of mirror(([[110, 95], [77, 153], [104, 221], [143, 114], [142, 208]] as [number, number][]).map(organelle), direction)) {
      els.push(C(x, y, 4, { tone: "c", fill: "c" }));
    }
  }
  return els;
}

export const guardCellDetailFigure = mk({
  caption: "Açık stomanın şeması. Gözenek, çeper ve hücre içi yapılar üç adımda gösterilir.",
  alt: "İki böbrek biçimli bekçi hücresinin arasında açık gözenek. Çizimde çevredeki epidermis hücreleri, gözenek yanındaki kalın çeper, dıştaki ince çeper, çekirdek, koful ve kloroplastlar ayrı adımlarda işaretleniyor.",
  h: 345,
  steps: guardCellDetailSteps.map(({ title }) => title),
  draw: (_v, step) => {
    const els = guardCellPair(1, step === 1);
    if (step === 0) {
      els.push(...label(270, 53, 327, 54, "Epidermis"));
      els.push(...label(233, 142, 327, 134, "Bekçi hücresi", "a"));
      els.push(L(xMid, 181, xMid, 299, { tone: "muted", thin: true }));
      els.push(...label(xMid, 299, 327, 283, "Stoma açıklığı", "b"));
    }
    if (step === 1) {
      els.push(...label(262, 115, 327, 92, "İnce dış çeper"));
      els.push(...label(218, 163, 327, 199, "Kalın iç çeper", "warn"));
    }
    if (step === 2) {
      els.push(...label(224, 98, 327, 83, "Kloroplast", "c"));
      els.push(...label(230, 145, 327, 148, "Koful", "b"));
      els.push(...label(208, 180, 327, 219, "Çekirdek"));
    }
    return { els, readout: [guardCellDetailSteps[step].detail] };
  },
});

const observedPores: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: poreMicrographTitle, src: stomataMicrograph, width: 1200, height: 600,
  assetSHA256: "bf6d4a5c3a758f5d9882288bedaaf590ce9eca66da799186ec010eec44b7e7b1",
  alt: "A ve B mikroskop görüntülerinde iki bekçi hücresi arasındaki açıklık işaretlenmiş. A’daki açıklık daha geniş, B’deki daha dar. Kırmızı çizgiler ölçüm yönünü ve B’nin ölçek çubuğu 3 mikrometreyi gösteriyor.",
};

export const poreMicrograph = {
  figure: observedPores,
  url: "https://bmcsystbiol.biomedcentral.com/articles/10.1186/1752-0509-6-146/figures/1",
  credit: "Beguerisse-Díaz ve ark. · BMC Systems Biology · Şekil 1 · WebP dönüşümü",
  licence: { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
};
