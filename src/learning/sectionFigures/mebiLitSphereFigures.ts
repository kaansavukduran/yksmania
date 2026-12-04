import { litSphereSolutionTitle, litSphereTitle, visibleSphereAt } from "../mebiLitSphere";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

function litSphereDraw(angle: number) {
  const { horizontal, vertical, percent } = visibleSphereAt(angle);
  const sourceX = -horizontal;
  const sourceY = -vertical;
  const sideX = 284;
  const sideY = 160;
  const sideRadius = 50;
  const frontX = 266;
  const frontY = 351;
  const frontRadius = 63;
  const diskEdge: [number, number][] = Array.from({ length: 65 }, (_, index) => {
    const theta = Math.PI - Math.PI * index / 64;
    return [Math.cos(theta), Math.sin(theta)];
  });
  const litOutline = [
    ...diskEdge,
    ...[...diskEdge].reverse().map(([x, rim]): [number, number] => [x, -horizontal * rim]),
  ];
  const shownPercent = percent.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  return {
    els: [
      T(266, 27, "Yandan görünüş", "c", { bold: true }),
      C(sideX, sideY, sideRadius, { tone: "ink", fill: "muted", bold: true }),
      L(96, sideY, sideX - sideRadius, sideY, { tone: "a", dash: true }),
      C(100, sideY, 6, { tone: "a", fill: "a" }),
      T(100, 205, "Gözlemci", "c", { bold: true, tone: "a" }),
      T(414, 51, "Paralel ışık", "c", { bold: true, tone: "b" }),
      ...[-32, 0, 32].map(offset => {
        const x = sideX - sourceY * offset;
        const y = sideY + sourceX * offset;
        const entry = Math.sqrt(sideRadius ** 2 - offset ** 2);
        return A(x + sourceX * 107, y + sourceY * 107, x + sourceX * entry, y + sourceY * entry, "b", { bold: true });
      }),
      T(266, 263, "Gözün gördüğü disk", "c", { bold: true }),
      C(frontX, frontY, frontRadius, { tone: "ink", fill: "muted", bold: true }),
      ...(percent > 0 ? [PL(litOutline.map(([x, y]) => [frontX + x * frontRadius, frontY - y * frontRadius]), { tone: "b", fill: "b", bold: true })] : []),
      T(266, 443, `Aydınlık: %${shownPercent}`, "c", { bold: true }),
    ],
    readout: [`Işık ve bakış arasında ${angle}°. Gözün gördüğü diskin %${shownPercent}’i doğrudan aydınlık.`],
  };
}

export const mebiLitSphereFigures = {
  [litSphereTitle]: mk({
    caption: "Işığın yönünü değiştir. Üstte paralel oklar küreye değiyor. Alttaki renkli bölüm gözün gördüğü aydınlık alanı gösteriyor.",
    alt: "Üstte yandan küre, gözlemci ve paralel ışınlar var. Altta yuvarlak görüntüde ışık alan ve karanlık kalan bölgeler ayrılıyor.",
    param: { label: "Işık ve bakış arasındaki açı", min: 0, max: 180, step: 15, init: 90, unit: "°" },
    h: 467,
    draw: litSphereDraw,
  }),
  [litSphereSolutionTitle]: mk({
    caption: "Işık yukarıdan ve bakış yandan gelince üst yarı aydınlık görünür.",
    alt: "Yukarıdan gelen paralel ışınlar kürenin üstüne ulaşıyor. Yandan bakan gözlemci dairenin üst yarısını aydınlık görüyor.",
    h: 467,
    draw: () => litSphereDraw(90),
  }),
};
