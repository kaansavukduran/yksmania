import { sphericalRay } from "../mebiSphericalAperture";
import { calculateSpecialMirrorPath, specialMirrorPaths, specialMirrorSolutionTitle, specialMirrorTitle } from "../mebiSpecialMirrorPaths";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

const readings = [
  "Paralel ışın yakın F’den geçer.",
  "Yakın F’den gelen ışın paralel döner.",
  "Normalden gelen ışın kendi yoluna döner.",
  "Tepede asal eksenle eşit açı oluşur.",
  "Yansıyan ışın M’nin ötesinde ekseni keser.",
  "Geri uzantı aynanın arkasında kesişir.",
  "Geri uzantı arkada F yakınından geçer.",
  "Arkadaki odağa yönelen ışın paralel döner.",
  "Arkadaki merkeze yönelen ışın kendi yoluna döner.",
  "Açıyı, temas noktası ile M’yi birleştiren doğrudan ölç.",
];

function drawPath(_: number, step: number) {
  const path = specialMirrorPaths[step] ?? specialMirrorPaths[0];
  const result = calculateSpecialMirrorPath(path);
  const { impact, incoming, outgoing, centerAt, focusAt, aimAt, axisAt, angle } = result;
  const x = (value: number) => 364 + 14 * value;
  const y = (value: number) => 197 - 14 * value;
  const profile = Array.from({ length: 33 }, (_, i) => {
    const height = -5 + i * 10 / 32;
    return [x(sphericalRay(height, path.kind).surface), y(height)] as [number, number];
  });
  const retro = path.aim === "center";
  const returnLength = step === 4 ? 18 : retro ? 6 : 9;
  const incidentLength = path.aim === "vertex" ? 7 : retro ? 10 : 12;
  const returned = { x: impact.x + returnLength * outgoing.x, y: impact.y + returnLength * outgoing.y };
  const source = { x: impact.x - incidentLength * incoming.x, y: impact.y - incidentLength * incoming.y };
  const markedCrossing = axisAt !== null && step !== 3 && !retro && axisAt > -19 && axisAt < 13;
  const virtualEnd = markedCrossing && axisAt !== null && axisAt > impact.x ? axisAt : null;
  const virtualTarget = path.kind === "convex" && path.aim !== "center" ? aimAt : null;
  const fmt = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  const label = path.kind === "convex" ? "Tümsek ayna" : "Çukur ayna";
  return {
    els: [
      T(266, 25, label, "c", { bold: true }),
      L(x(-20), y(0), x(14), y(0), { tone: "muted", dash: true }),
      PL(profile, { tone: "ink", open: true, bold: true }),
      L(x(impact.x), y(impact.y), x(centerAt), y(0), { tone: "muted", dash: true }),
      A(x(source.x), y(source.y), x(impact.x), y(impact.y), "a"),
      ...(retro ? [L(x(impact.x), y(impact.y), x(returned.x), y(returned.y), { tone: "b", bold: true }), A(x((impact.x + returned.x) / 2), y((impact.y + returned.y) / 2), x(returned.x), y(returned.y), "b")]
        : [A(x(impact.x), y(impact.y), x(returned.x), y(returned.y), "b", { bold: true })]),
      ...(virtualEnd !== null ? [L(x(impact.x), y(impact.y), x(virtualEnd), y(0), { tone: "b", dash: true })] : []),
      ...(virtualTarget !== null ? [L(x(impact.x), y(impact.y), x(virtualTarget), y(0), { tone: "a", dash: true })] : []),
      C(x(impact.x), y(impact.y), 3, { tone: "ink", fill: "ink" }),
      C(x(focusAt), y(0), 2.5, { tone: "ink", fill: "ink" }),
      C(x(centerAt), y(0), 3, { tone: "ink", fill: "ink" }),
      ...(markedCrossing && axisAt !== null ? [C(x(axisAt), y(0), 4, { tone: "b", fill: "b" })] : []),
      T(x(0), y(-1.9), "T", "c", { bold: true }),
      T(x(focusAt), y(-1.9), "F", "c", { bold: true }),
      T(x(centerAt), y(-1.9), "M", "c", { bold: true }),
      T(266, 355, `Gelme = yansıma = ${fmt(angle)}°`, "c", { bold: true }),
    ],
    readout: [readings[step] ?? readings[0], `Normalden ölçülen gelme ve yansıma açıları ${fmt(angle)}°.`],
  };
}

export const specialMirrorFigures = {
  [specialMirrorTitle]: mk({
    caption: "T tepe, F yaklaşık odak, M merkez. Oklar ışığın yönünü, kesikli çizgiler normal veya uzantıyı gösterir.",
    alt: "Aynaya değen ışın, değme noktasını merkeze bağlayan normal ve bu normale göre yansıyan ışın.",
    steps: specialMirrorPaths.map(path => path.label),
    h: 378,
    draw: drawPath,
  }),
  [specialMirrorSolutionTitle]: mk({
    caption: "Tepeye değen ışında asal eksen normaldir. Yansıyan ışın eksenin öbür yanına gider.",
    alt: "Aynanın tepesinde biri eksenin üstünde diğeri altında olan iki ışın. İkisi de asal eksenle 45 derece yapıyor.",
    h: 378,
    draw: () => drawPath(0, 3),
  }),
};
