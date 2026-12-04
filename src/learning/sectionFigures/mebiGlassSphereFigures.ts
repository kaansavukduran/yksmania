import { glassSphereRadius, glassSphereRay, sphereRefractionSolutionTitle, sphereRefractionTitle } from "../mebiGlassSphere";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

function sphereRay(offset: number) {
  const ray = glassSphereRay(offset);
  const { entry, exit, after } = ray;
  const cx = 265, cy = 240, scale = 10;
  const x = (value: number) => cx + scale * value;
  const y = (value: number) => cy - scale * value;
  const format = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  const out = { x: exit.x + 11 * after.x, y: exit.y + 11 * after.y };
  return {
    els: [
      T(265, 28, "Cam küreye giren ışın", "c", { bold: true }),
      C(cx, cy, scale * glassSphereRadius, { tone: "ink", fill: "b" }),
      L(x(entry.x * 1.45), y(entry.y * 1.45), cx, cy, { tone: "muted", dash: true }),
      L(cx, cy, x(exit.x * 1.45), y(exit.y * 1.45), { tone: "muted", dash: true }),
      A(x(-19), y(offset), x(entry.x), y(entry.y), "a"),
      A(x(entry.x), y(entry.y), x(exit.x), y(exit.y), "b", { bold: true }),
      A(x(exit.x), y(exit.y), x(out.x), y(out.y), "c", { bold: true }),
      C(cx, cy, 3, { tone: "ink", fill: "ink" }),
      C(x(entry.x), y(entry.y), 4, { tone: "a", fill: "a" }),
      C(x(exit.x), y(exit.y), 4, { tone: "c", fill: "c" }),
      T(70, 85, "Hava", "e", { bold: true }),
      T(cx, 110, "Cam", "c", { bold: true }),
      T(460, 85, "Hava", "w", { bold: true }),
      T(cx, 390, `Giriş ${format(ray.entryAngle)}° → ${format(ray.glassAngle)}°`, "c", { bold: true }),
      T(cx, 428, `Çıkış ${format(ray.glassAngle)}° → ${format(ray.exitAngle)}°`, "c", { bold: true }),
    ],
    readout: [
      offset === 0 ? "Işın iki yüzeye de dik gelir." : "Girişte normale yaklaşır. Çıkışta ikinci normalden uzaklaşır.",
      `Havadan cama: ${format(ray.entryAngle)}° → ${format(ray.glassAngle)}°. Camdan havaya: ${format(ray.glassAngle)}° → ${format(ray.exitAngle)}°.`,
    ],
  };
}

export const sphereRefractionFigures = {
  [sphereRefractionTitle]: mk({
    caption: "Kesikli çizgiler girişteki ve çıkıştaki normal. İlk çizgi bir temas noktasını, ikinci çizgi öbür temas noktasını merkeze bağlar.",
    alt: "Havadan cam küreye geçen ışın iki ayrı noktada yön değiştirebilir. Kürenin merkezinden geçen kesikli doğrular yerel normallerdir.",
    param: { label: "Gelen ışının merkez hizasından uzaklığı", min: 0, max: 6, step: 1, init: 0, unit: " cm" },
    h: 453,
    draw: sphereRay,
  }),
  [sphereRefractionSolutionTitle]: mk({
    caption: "Merkez doğrultusundaki ışın cam kürenin iki yüzüne de dik ulaşır.",
    alt: "Havadan cama ve yeniden havaya geçen üç ışın parçası cam kürenin çapı üzerinde yan yana.",
    h: 453,
    draw: () => sphereRay(0),
  }),
};
