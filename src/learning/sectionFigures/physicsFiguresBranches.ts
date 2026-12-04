import { physicsBranches, physicsBranchesSolutionTitle, physicsBranchesTitle } from "../mebiPhysicsBranches";
import { poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

const frame = (step: number) => {
  const selected = physicsBranches[step];
  const els: El[] = [
    txt(v(0, 4.65), "Fizik", "c", { tone: "ink", bold: true }),
    seg(v(0, 4.1), v(0, -2.35), { tone: "muted", thin: true }),
  ];
  physicsBranches.forEach(({ short }, index) => {
    const side = index < 4 ? -1 : 1;
    const x = side * 3.15;
    const y = 2.9 - index % 4 * 1.75;
    const active = index === step;
    els.push(seg(v(0, y), v(side * 1.12, y), { tone: active ? "c" : "muted", bold: active, thin: !active }));
    els.push(poly([v(x - 2.03, y - .64), v(x + 2.03, y - .64), v(x + 2.03, y + .64), v(x - 2.03, y + .64)], {
      tone: active ? "c" : "muted", fill: active ? "c" : undefined, bold: active, thin: !active,
    }));
    short.forEach((line, lineIndex) => {
      const labelY = short.length === 1 ? y : y + .31 - .62 * lineIndex;
      els.push(txt(v(x, labelY), line, "c", { tone: "ink", bold: active }));
    });
  });
  return { els, readout: [selected.name, selected.object, selected.example] };
};

export const physicsBranchesFigures = {
  [physicsBranchesTitle]: {
    caption: "Sekiz dalı sırayla aç. Seçili dalın incelediği ilişki ve bir araştırma sorusu aşağıda gösterilir.",
    alt: "Fizikten sekiz alt alana giden bir ağaç şeması. Her adımda bir dal vurgulanır.",
    steps: physicsBranches.map(({ name }) => name),
    draw: (_value, step) => frame(step),
  },
  [physicsBranchesSolutionTitle]: {
    caption: "Buzun erimesini açıklamak için hâl değişimi ve ısı aktarımı dalına bak.",
    alt: "Sekiz fizik dalı arasında termodinamik vurgulanıyor.",
    draw: () => frame(1),
  },
} satisfies Record<string, FigureDef>;
