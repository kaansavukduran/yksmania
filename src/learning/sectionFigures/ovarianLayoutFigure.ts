import { ovarianRegions } from "../oviductAnatomy";
import { C, L, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const labelPositions = [
  { from: [309, 144], to: [365, 148], label: "Yumurtalık" },
  { from: [271, 83], to: [360, 54], label: "Yumurta kanalı" },
  { from: [209, 175], to: [361, 186], label: "Endometriyum" },
  { from: [190, 233], to: [335, 230], label: "Serviks" },
] as const;

export const ovarianLayoutFigure = mk({
  caption: "İki yumurtalık, saçaklı kanal uçları ve rahim önden aynı çizimde izlenir. Sağdaki etiket seçilen yapıyı gösterir.",
  alt: "Ortada rahim. İki yandan kanallar yumurtalıklara doğru kıvrılır ve saçaklı açık uçla sonlanır. Rahmin iç tabakası kesik çizgilidir. Altta serviks ve vajina vardır.",
  h: 300,
  steps: ovarianRegions.map(region => region.title),
  draw: (_value, index) => {
    const marker = labelPositions[index];
    const els: El[] = [
      S([[126, 101], [190, 84], [254, 101], [237, 171], [205, 207], [203, 244], [176, 244], [174, 207], [145, 174]], { tone: "warn", fill: "warn", bold: true }),
      S([[145, 111], [190, 112], [235, 111], [222, 152], [192, 204], [182, 201], [157, 153]], { tone: "b", dash: true, bold: true }),
      S([[177, 244], [170, 260], [168, 291]], { open: true, tone: "warn", bold: true }),
      S([[203, 244], [211, 262], [212, 291]], { open: true, tone: "warn", bold: true }),
    ];
    for (const side of [-1, 1]) {
      const x = (distance: number) => 190 + side * distance;
      els.push(S([[x(48), 105], [x(72), 85], [x(111), 73], [x(148), 81], [x(158), 111]], { open: true, tone: "c", bold: true }));
      for (const offset of [-7, 0, 7]) els.push(L(x(157 + offset), 105, x(155 + 2 * offset), 127, { tone: "c" }));
      els.push(C(x(119), 144, 24, { tone: "a", fill: "a", bold: true }));
      for (const [dx, dy, r] of [[-8, -6, 4], [6, 7, 6], [-2, 10, 3]]) {
        els.push(C(x(119 + dx), 144 + dy, r, { tone: "a" }));
      }
    }
    els.push(...lead(marker.from[0], marker.from[1], marker.to[0], marker.to[1], marker.label, "ink", true));
    if (index === 3) els.push(...lead(211, 270, 335, 269, "Vajina", "ink"));
    els.push(T(190, 55, "Rahim", "c", { tone: "warn", bold: true }));
    return { els, readout: [ovarianRegions[index].detail] };
  },
});
