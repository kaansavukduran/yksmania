import { lensRaysCases, lensRaysSolutionTitle, lensRaysTitle, thinLensRayAt } from "../mebiLensRays";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

function lensRay(_: number, step: number) {
  const { selected, lensHeight, incomingSlope, outgoingSlope, outgoingCrossing } = thinLensRayAt(step);
  const { focus, incomingCrossing, throughCenter } = selected;
  const x = (value: number) => 266 + 11.5 * value;
  const y = (value: number) => 220 - 16 * value;
  const convex = focus > 0;
  const radius = Math.abs(focus);
  const curve = (height: number) => convex ?
    0.16 + 0.52 * (1 - (height / 3.3) ** 2) : 0.18 + 0.5 * (height / 3.3) ** 2;
  const profile = [-1, 1].flatMap(side => Array.from({ length: 35 }, (_, i) => {
    const height = side * 3.3 * (1 - 2 * i / 34);
    return [x(side * curve(height)), y(height)] as [number, number];
  }));
  const start = incomingCrossing !== null && incomingCrossing < 0 ? incomingCrossing - 1.2 : -15;
  const end = 15;
  const format = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  const points = [[-2 * radius, "2F"], [-radius, "F"], [0, "O"], [radius, "F"], [2 * radius, "2F"]] as const;
  return {
    els: [
      T(266, 26, convex ? "İnce kenarlı" : "Kalın kenarlı", "c", { bold: true }),
      L(x(-20), y(0), x(16), y(0), { tone: "muted", dash: true }),
      PL(profile, { tone: "ink", fill: "b", bold: true }),
      A(x(start), y(lensHeight + start * incomingSlope), x(0), y(lensHeight), "a"),
      A(x(0), y(lensHeight), x(end), y(lensHeight + end * outgoingSlope), "b", { bold: true }),
      ...(incomingCrossing !== null && incomingCrossing > 0 ?
        [L(x(0), y(lensHeight), x(incomingCrossing), y(0), { tone: "a", dash: true })] : []),
      ...(outgoingCrossing !== null && outgoingCrossing < -1e-8 ?
        [L(x(0), y(lensHeight), x(outgoingCrossing), y(0), { tone: "b", dash: true, bold: true })] : []),
      ...points.map(([position]) => C(x(position), y(0), 2.5, { tone: "ink", fill: "ink" })),
      ...points.map(([position, label]) => T(x(position), y(0) + 43, label, "c", { bold: true })),
      ...(outgoingCrossing !== null && !throughCenter ? [C(x(outgoingCrossing), y(0), 4, { tone: "b", fill: "b" })] : []),
      T(266, 434, selected.label, "c", { bold: true }),
    ],
    readout: [
      selected.observation,
      throughCenter ? "Optik merkezde iki doğrultu aynı." :
        outgoingCrossing === null ? "Sonlu eksen kesişimi yok." :
          `Çıkan ışın veya geri uzantısı mercekten ${format(Math.abs(outgoingCrossing))} cm uzakta ekseni keser.`,
    ],
  };
}

export const lensRaysFigures = {
  [lensRaysTitle]: mk({
    caption: "İki merceğin özel ışınlarını sırayla aç. O optik merkez, F odak, 2F iki odak uzaklığını gösterir. Kesikli renkli çizgiler uzantıdır.",
    alt: "Soldan girip sağdan çıkan ışınların yolları ile gerçek veya sanal eksen kesişimi. Mercek üzerinde optik merkez, iki odak ve iki 2F işareti var.",
    steps: lensRaysCases.map(selected => selected.label),
    h: 463,
    draw: lensRay,
  }),
  [lensRaysSolutionTitle]: mk({
    caption: "Sağdaki 2F’ye yönelen ışının çıkan geri uzantısı soldaki 2F’de ekseni keser.",
    alt: "Kalın kenarlı merceğe gelen ışının kesikli uzantısı sağdaki 2F’ye, kırılan ışının kesikli geri uzantısı soldaki 2F’ye ulaşır.",
    h: 463,
    draw: () => lensRay(0, 8),
  }),
};
