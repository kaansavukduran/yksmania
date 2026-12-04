import { fetalStages } from "../fetalTiming";
import { B, C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const silhouettes = [
  { head: [239, 194, 27], body: [[228, 216], [216, 241], [233, 275], [261, 273], [275, 248], [252, 226]], arms: [[236, 230, 269, 220]], legs: [[247, 260, 278, 251]] },
  { head: [228, 177, 34], body: [[220, 205], [203, 234], [216, 277], [250, 288], [273, 266], [257, 221]], arms: [[229, 223, 263, 216], [263, 216, 276, 188]], legs: [[240, 263, 282, 277], [282, 277, 298, 246]] },
  { head: [233, 166, 37], body: [[222, 197], [198, 231], [205, 277], [231, 303], [272, 296], [291, 266], [268, 213]], arms: [[232, 220, 270, 223], [270, 223, 290, 193]], legs: [[242, 278, 290, 280], [290, 280, 325, 251]] },
] as const;

export const fetalTimingFigure = mk({
  caption: "Fetal gelişimin üç şematik görünümü. Her adım aynı örnek evreyi iki başlangıç noktasından sayar. Çizimler ölçekli değildir.",
  alt: "Üç şematik fetal görünüm. Üstte gebelik haftası ve döllenme sonrası hafta yan yana. Altta kıvrılmış gövde ve gelişen uzuvlar gösterilir.",
  h: 383,
  steps: fetalStages.map(stage => stage.name),
  draw: (_value, step) => {
    const stage = fetalStages[step];
    const shape = silhouettes[step];
    const [x, y, radius] = shape.head;
    const elements: El[] = [
      ...B(135, 54, `Gebelik\n${stage.gestation}. hafta`, { w: 242, tone: "b", text: "b" }),
      ...B(398, 54, `Döllenme sonrası\nYaklaşık ${stage.gestation - 2}. hafta`, { w: 242, tone: "c", text: "c" }),
      S([[262, 110], [180, 139], [154, 220], [182, 304], [266, 330], [362, 288], [378, 206], [348, 142]], { tone: "b", fill: "b" }),
      C(x, y, radius, { tone: "c", fill: "c", bold: true }),
      S(shape.body.map(([px, py]): [number, number] => [px, py]), { tone: "c", fill: "c", bold: true }),
      ...[...shape.arms, ...shape.legs].map(([x1, y1, x2, y2]) => L(x1, y1, x2, y2, { tone: "c", bold: true })),
      T(266, 352, stage.name, "c", { tone: "ink", bold: true }),
    ];
    return { els: elements, readout: [stage.detail] };
  },
});
