import { mirrorScreenAt, mirrorScreenFocus, mirrorScreenHeight, mirrorScreenPositions, mirrorScreenSolutionTitle, mirrorScreenTitle } from "../mebiMirrorScreen";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

function screenDiagram(screen: number, step: number) {
  const selected = mirrorScreenPositions[step] ?? mirrorScreenPositions[0];
  const { distance } = selected;
  const { fromFocus, fromVertex, slopeA, slopeB, hits, image, focused } = mirrorScreenAt(distance, screen);
  const x = (position: number) => 363 + 10 * position;
  const y = (height: number) => 220 - 13 * height;
  const pointSource = distance === null;
  const sourceX = x(-(distance ?? 28));
  const screenX = x(-screen);
  const end = 23;
  const tone = focused ? "b" : "c";
  const format = (number: number) => number.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  return {
    els: [
      T(266, 24, selected.label, "c", { bold: true }),
      L(x(-32), y(0), x(13), y(0), { tone: "muted", dash: true }),
      L(x(0), y(-3.7), x(0), y(3.7), { tone: "ink", bold: true }),
      C(x(-mirrorScreenFocus), y(0), 3, { tone: "ink", fill: "ink" }),
      C(x(-2 * mirrorScreenFocus), y(0), 3, { tone: "ink", fill: "ink" }),
      T(x(-mirrorScreenFocus), 82, "F", "c", { bold: true }),
      T(x(-2 * mirrorScreenFocus), 82, "M", "c", { bold: true }),
      T(x(0), 82, "T", "c", { bold: true }),
      L(x(-mirrorScreenFocus), 104, x(-mirrorScreenFocus), y(0) - 8, { tone: "muted", dash: true, thin: true }),
      L(x(-2 * mirrorScreenFocus), 104, x(-2 * mirrorScreenFocus), y(0) - 8, { tone: "muted", dash: true, thin: true }),
      L(x(0), 104, x(0), y(3.7) - 8, { tone: "muted", dash: true, thin: true }),
      ...(pointSource ? [] : [A(sourceX, y(0), sourceX, y(mirrorScreenHeight), "ink", { bold: true })]),
      A(sourceX, y(fromFocus), x(0), y(fromFocus), "a"),
      A(sourceX, y(pointSource ? fromVertex : mirrorScreenHeight), x(0), y(fromVertex), "b"),
      A(x(0), y(fromFocus), x(-end), y(fromFocus - end * slopeA), "a"),
      A(x(0), y(fromVertex), x(-end), y(fromVertex - end * slopeB), "b"),
      ...(image && image.distance < 0 ? [
        L(x(0), y(fromFocus), x(-image.distance), y(image.height), { tone: "a", dash: true }),
        L(x(0), y(fromVertex), x(-image.distance), y(image.height), { tone: "b", dash: true }),
      ] : []),
      ...(image && image.height !== 0 ? [
        A(x(-image.distance), y(0), x(-image.distance), y(image.height), "warn", { dash: image.distance < 0 }),
      ] : []),
      L(screenX, y(Math.min(...hits) - 1.2), screenX, y(Math.max(...hits) + 1.2), { tone, bold: true }),
      C(screenX, y(hits[0]), 5, { tone: "a", fill: "a" }),
      ...(focused ? [] : [C(screenX, y(hits[1]), 5, { tone: "b", fill: "b" })]),
      T(266, 453, `Perde ${format(screen)} cm`, "c", { bold: true, tone }),
    ],
    readout: [
      focused ? "İki iz birleşti. Görüntü perdeye düşüyor." : "Perdede iki ayrı iz var.",
      `İzler arası uzaklık: ${format(Math.abs(hits[0] - hits[1]))} cm.`,
      !image ? "Işınlar paralel. Sonlu görüntü yok." :
        image.distance < 0 ? `Sanal görüntü: aynanın arkasında ${format(-image.distance)} cm.` :
          `Gerçek görüntü: aynanın önünde ${format(image.distance)} cm.`,
    ],
  };
}

export const mirrorScreenFigures = {
  [mirrorScreenTitle]: mk({
    caption: "Oklar cisim ve görüntüyü, iki renkli yol ışınları gösterir. Perdeyi öne veya arkaya kaydırınca üzerindeki iki ışın izi yer değiştirir.",
    alt: "Küçük açı modelindeki çukur ayna, asal eksen, F ve M. Perde yalnız aynanın önünde ilerler ve iki yansıyan ışının ona değdiği yerleri gösterir.",
    steps: mirrorScreenPositions.map(position => position.label),
    param: { label: "Perdenin aynaya uzaklığı", min: 2, max: 22, step: 0.5, init: 6, unit: " cm" },
    h: 471,
    draw: screenDiagram,
  }),
  [mirrorScreenSolutionTitle]: mk({
    caption: "9 cm’deki cismin görüntüsü 18 cm’de. Perdeyi 18 cm’ye getirince ışın izleri birleşir.",
    alt: "Çukur aynadaki iki yansıyan ışın 18 santimetreye konan perdede aynı noktaya ulaşıyor.",
    h: 471,
    draw: () => screenDiagram(18, 3),
  }),
};
