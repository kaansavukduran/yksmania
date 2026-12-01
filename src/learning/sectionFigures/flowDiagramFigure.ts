import { flowNodes, flowPaths } from "../flowDiagramTeaching";
import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function node(x: number, y: number, label: string, active: boolean): El[] {
  const tone = active ? "a" : "muted";
  return [
    poly([v(x - 2.65, y - 0.45), v(x + 2.65, y - 0.45), v(x + 2.65, y + 0.45), v(x - 2.65, y + 0.45)], { tone, fill: tone, bold: active }),
    txt(v(x, y), label, "c", { bold: active, small: true }),
  ];
}

export const flowDiagramFigure: FigureDef = {
  caption: "Özgün başvuru şeması. Bir koşul seçip okların hangi sırayla izleneceğini karşılaştır.",
  alt: "Formu doldur kutusundan Alanları kontrol et kutusuna ok var. Eksik varsa ok Formu düzelt kutusuna gider. Düzeltme Formu doldur kutusuna döner. Alanlar tamamsa ok Başvuruyu gönder kutusuna gider.",
  steps: flowPaths.map(({ label }) => label),
  draw: (_values, step) => {
    const first: Tone = step !== 2 ? "a" : "ink";
    const missing: Tone = step === 1 ? "a" : "ink";
    const complete: Tone = step === 2 ? "a" : "ink";
    const current = flowPaths[step];
    return {
      els: [
        ...node(0, 6.2, flowNodes.start, current.route.some((label) => label === flowNodes.start)),
        ...node(0, 3.9, flowNodes.check, true),
        ...node(-3.5, 0.75, flowNodes.fix, step === 1),
        ...node(3.5, 0.75, flowNodes.send, step === 2),
        vec(v(0, 5.68), v(0, 4.45), { tone: first, bold: step !== 2 }),
        vec(v(-1.45, 3.38), v(-3.0, 1.34), { tone: missing, bold: step === 1 }),
        txt(v(-3.30, 2.74), "Eksik varsa", "c", { tone: missing, small: true }),
        vec(v(1.45, 3.38), v(3.0, 1.34), { tone: complete, bold: step === 2 }),
        txt(v(3.30, 2.74), "Tamamsa", "c", { tone: complete, small: true }),
        poly([v(-6.23, 0.75), v(-7.0, 0.75), v(-7.0, 6.2), v(-3.4, 6.2)], { open: true, tone: missing, bold: step === 1 }),
        vec(v(-3.4, 6.2), v(-2.77, 6.2), { tone: missing, bold: step === 1 }),
      ],
      readout: [current.route.join(" → "), current.note],
    };
  },
};
