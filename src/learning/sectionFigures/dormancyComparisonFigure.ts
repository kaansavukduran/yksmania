import { dormancyRounds } from "../germinationConditions";
import { A, B, C, PL, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const dormancyComparisonFigure = mk({
  caption: "Bu deney şemasında iki canlı tohum aynı sıcaklık ve oksijen koşulunda tutulur. Su ve dormansi durumları üç adımda gösterilir.",
  alt: "Solda dormanside olmayan tohum, sağda başlangıçta dormansideki tohum. Kuru ortamda iki kök de çıkmaz. Yeterli su verilince sol kök, dormansi sona erince sağ kök de çıkar.",
  h: 260,
  steps: dormancyRounds.map(round => round.name),
  draw: (_value, stage) => {
    const round = dormancyRounds[stage];
    const seeds = [128, 404];
    const els: El[] = [];
    for (const [i, x] of seeds.entries()) {
      const rooted = round.roots[i];
      const condition = i === 0 || stage === 2 ? "Dormansi yok" : "Dormansi sürüyor";
      els.push(...B(x, 34, condition, { w: 220, tone: "ink" }));
      els.push(C(x, 124, round.watered ? 22 : 17, { tone: "warn", fill: "warn", bold: true }));
      if (round.watered) els.push(A(x, 65, x, 93, "c"));
      if (rooted) {
        els.push(PL([[x, 134], [x - 7, 158], [x + 4, 172], [x - 4, 183]], { open: true, tone: "a", bold: true }));
      }
      els.push(T(x, 213, rooted ? "Kök çıktı" : "Kök çıkmadı", "c", { tone: rooted ? "a" : "warn", bold: true }));
    }
    els.push(T(266, 244, round.watered ? "Su yeterli" : "Su yetersiz", "c", { tone: "c", bold: true }));
    return { els, readout: [round.detail] };
  },
});
