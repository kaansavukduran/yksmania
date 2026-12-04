import { crookesExampleTitle, crookesModes, crookesTitle } from "../mebiCrookesRadiometer";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

type Point = [number, number];
const centre: Point = [266, 157];
const point = (angle: number, radius: number, tangent: number): Point => [
  centre[0] + radius * Math.cos(angle) - tangent * Math.sin(angle),
  centre[1] + radius * Math.sin(angle) + tangent * Math.cos(angle),
];

function crookesScene(degrees: number, step: number) {
  const withGas = step !== 1;
  const phase = withGas ? degrees : 0;
  const angles = [0, 90, 180, 270].map((angle) => (phase + angle + 18) * Math.PI / 180);
  const vanes = angles.flatMap((angle) => {
    const [x, y] = point(angle, 56, 0);
    const dark = [point(angle, 56, 0), point(angle, 101, 0), point(angle, 101, 20), point(angle, 56, 20)];
    const reflective = [point(angle, 56, -20), point(angle, 101, -20), point(angle, 101, 0), point(angle, 56, 0)];
    return [
      L(centre[0], centre[1], x, y, { tone: "ink", bold: true }),
      PL(dark, { tone: "ink", fill: "ink" }),
      PL(reflective, { tone: "ink", fill: "muted" }),
    ];
  });
  return {
    els: [
      T(266, 26, withGas ? "Seyrek gaz var" : "Gaz çok az", "c", { bold: true }),
      C(centre[0], centre[1], 113, { tone: "b" }),
      ...vanes,
      C(centre[0], centre[1], 6, { tone: "ink", fill: "ink" }),
      T(266, 307, `Şemadaki dönme: ${phase}°`, "c", { bold: true }),
    ],
    readout: [crookesModes[withGas ? 0 : 1].detail],
  };
}

export const mebiCrookesRadiometerFigures = {
  [crookesTitle]: mk({
    caption: "Kanatlara yukarıdan bakıyoruz. Gaz koşulunu seç ve sürgüyü ilerlet. Açı, ölçüm değil çizimin konumudur.",
    alt: "Dairesel hazne içinde bir mile bağlı dört kanat. Kanatların koyu ve açık tarafı var. Alt yazı şemadaki dönme açısını bildiriyor.",
    steps: crookesModes.map(({ label }) => label),
    param: { label: "Gösterim adımı", min: 0, max: 80, step: 10, init: 0, playMs: 5200, plain: true },
    h: 344,
    draw: crookesScene,
  }),
  [crookesExampleTitle]: mk({
    caption: "Gaz yok denecek kadar az olduğunda şema, gazın oluşturduğu dönmeyi göstermez.",
    alt: "Seyrek gaz etkisi ihmal edildiğinde dört kanat başlangıç konumunda kalıyor.",
    h: 344,
    draw: () => crookesScene(0, 1),
  }),
};
