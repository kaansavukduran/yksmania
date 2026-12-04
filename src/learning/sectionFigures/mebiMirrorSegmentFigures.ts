import { mirrorSegmentEnds, mirrorSegmentLength, mirrorSegmentSolutionTitle, mirrorSegmentTitle } from "../mebiMirrorSegment";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

const mirror = 266;
const scale = 44;
const floor = 240;
const stepNames = ["A ucunu yansıt", "B ucunu yansıt", "İki görüntü ucunu birleştir"];

function mirrorSegmentDraw(step: number) {
  const points = mirrorSegmentEnds.map(end => ({
    ...end,
    x: mirror - end.distance * scale,
    imageX: mirror + end.distance * scale,
    y: floor - end.height * scale,
  }));
  const [first, second] = points;
  const chosen = points[step];
  const rayPositions = step === 0 ? [185, 255] : [105, 175];
  const length = mirrorSegmentLength.toLocaleString("tr-TR");
  return {
    els: [
      T(266, 29, stepNames[step] ?? stepNames[2], "c", { bold: true }),
      L(mirror, 71, mirror, 289, { tone: "ink", bold: true }),
      T(mirror, 310, "Ayna", "c", { bold: true }),
      L(first.x, first.y, second.x, second.y, { tone: "ink", bold: true }),
      ...(step > 1 ? [L(first.imageX, first.y, second.imageX, second.y, { tone: "b", dash: true, bold: true })] : []),
      ...(chosen ? rayPositions.flatMap(y => {
        const extension = (mirror - chosen.x + 22) / (chosen.imageX - mirror);
        const exitX = mirror - (chosen.imageX - mirror) * extension;
        const exitY = y + (y - chosen.y) * extension;
        return [
          A(chosen.x, chosen.y, mirror, y, "a"),
          A(mirror, y, exitX, exitY, "b"),
          L(mirror, y, chosen.imageX, chosen.y, { dash: true, tone: "b" }),
        ];
      }) : points.flatMap(({ x, imageX, y }) => [
        L(x, y, mirror, y, { tone: "muted", dash: true }),
        L(mirror, y, imageX, y, { tone: "muted", dash: true }),
      ])),
      ...points.flatMap(({ name, x, y }) => [
        C(x, y, 4, { tone: "ink", fill: "ink" }),
        T(x - 15, y + 22, name, "c", { bold: true }),
      ]),
      ...points.slice(0, step + 1).flatMap(({ name, imageX, y }) => [
        C(imageX, y, 4, { tone: "b", fill: "b" }),
        T(imageX + 15, y + 22, `${name}′`, "c", { bold: true, tone: "b" }),
      ]),
      T(143, 345, step > 1 ? `Cisim ${length} m` : "Gerçek ışınlar", "c", { bold: true }),
      T(393, 345, step > 1 ? `Görüntü ${length} m` : "Kesikli uzantılar", "c", { bold: true, tone: "b" }),
    ],
    readout: chosen
      ? [`${chosen.name} ve ${chosen.name}′ aynanın iki yanında aynı yükseklikte ve aynaya ${chosen.distance.toLocaleString("tr-TR")} m uzaklıktadır.`]
      : [`A–B ve A′–B′ uzunlukları ${length} m’dir. Her iki uç çiftinde yatay fark 1,5 m ve düşey fark 2 m’dir.`],
  };
}

export const mebiMirrorSegmentFigures = {
  [mirrorSegmentTitle]: mk({
    caption: "Önce A, sonra B ucunun iki ışınını izle. Aynanın arkasındaki kesikli uzantıları birleştirerek görüntü parçasını kur.",
    alt: "Düşey aynanın solunda eğik A–B parçası var. Sağda yansıyan ışınların kesikli uzantıları A′ ve B′ uçlarını veriyor.",
    steps: stepNames,
    h: 369,
    draw: (_, step) => mirrorSegmentDraw(step),
  }),
  [mirrorSegmentSolutionTitle]: mk({
    caption: "Yatay fark 1,5 m ve düşey fark 2 m olduğundan iki tarafta da doğru parçası 2,5 m.",
    alt: "Eğik A–B parçası ve aynaya göre simetrik A′–B′ görüntüsü. İki parçanın uzunluğu 2,5 metre olarak gösterilir.",
    h: 369,
    draw: () => mirrorSegmentDraw(2),
  }),
};
