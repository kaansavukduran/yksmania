import { girdlingExampleFigures, girdlingStates, traceStates, tracerExampleFigures } from "../phloemTeachingExperiments";
import { A, L, PL, R, S, T, mk } from "./biologyFigures060Kit";
import type { El, FigureDef, Tone } from "./figureKit";

function plant(x: number, wilt: boolean): El[] {
  const green: Tone = wilt ? "warn" : "a";
  const bend = wilt ? 16 : 0;
  return [
    PL([[x - 48, 276], [x + 48, 276], [x + 36, 376], [x - 37, 376]], { tone: "warn", fill: "muted", bold: true }),
    L(x - 46, 296, x + 46, 296, { tone: "muted" }),
    L(x, 284, x - bend, 133, { tone: green, bold: true }),
    S([[x - bend, 144], [x - 29, 112 + bend], [x - 53, 120 + bend], [x - 39, 140 + bend], [x - bend, 144]], { tone: green, fill: green }),
    S([[x - 8, 171], [x + 22, 145 + bend], [x + 46, 143 + bend], [x + 31, 169 + bend], [x - 8, 171]], { tone: green, fill: green }),
    PL([[x, 286], [x, 326], [x - 19, 347], [x - 25, 363]], { tone: wilt ? "muted" : "ink", open: true }),
    PL([[x, 312], [x + 16, 339], [x + 28, 363]], { tone: wilt ? "muted" : "ink", open: true }),
  ];
}

export const girdlingExperimentFigure = mk({
  caption: "İki saksıda karşılaştırma modeli. Sağlam bitkide ksilem ve floem süreklidir. Halkalı örnekte floem yolu kesilir ve ksilem ilk anda sağlam kalır.",
  alt: "Solda sağlam kontrol, sağda floem halkası çıkarılan bitki. Aşağı yönlü şeker oku halkada durur, yukarı yönlü su oku başta devam eder. Son adımda sağ bitkinin kökü ve yaprakları zayıflamış gösterilir.",
  h: 425,
  steps: girdlingStates.map(({ title }) => title),
  draw: (_value, step) => {
    const late = step === 2;
    const cut = step > 0;
    const els: El[] = [
      T(126, 32, "Sağlam kontrol", "c", { bold: true }),
      T(381, 32, cut ? "Floem halkası kesik" : "Deney bitkisi", "c", { bold: true }),
      ...plant(126, false),
      ...plant(381, late),
      A(55, 274, 55, 118, "b", { bold: true }),
      A(195, 141, 195, 278, "a", { bold: true }),
      A(306, 274, 306, 118, late ? "muted" : "b", { bold: true, dash: late }),
      A(453, 141, 453, cut ? 213 : 278, "a", { bold: true }),
      T(105, 401, "Su", "c", { tone: "b" }),
      T(155, 401, "Şeker", "c", { tone: "a" }),
    ];
    if (cut) {
      els.push(R(368, 213, 394, 225, { tone: "warn", fill: "warn", bold: true }));
      els.push(L(439, 217, 465, 217, { tone: "warn", bold: true }));
    }
    return { els, readout: [girdlingStates[step].detail] };
  },
});

const traceMarks = [
  { point: [177, 110], text: "İşaretli CO₂", y: 100 },
  { point: [232, 132], text: "Yaprakta şeker", y: 114 },
  { point: [265, 221], text: "Floemde şeker", y: 213 },
  { point: [270, 307], text: "Kök havuzu", y: 299 },
  { point: [242, 355], text: "Kökte nişasta", y: 339 },
] as const;

export const carbonTracerFigure = mk({
  caption: "Karbon izleme şeması. Yıldız, kaynaktan havuza hareket eden karbonu gösterir. Her adımda karbonun bulunduğu yapı ile molekül biçimini oku.",
  alt: "Yapraklı bir bitki ve saksıdaki kökleri. Yıldız önce yaprağa giren CO₂ yanında, sonra yapraktaki şeker, floem, kök hücresi ve kökte biriken nişasta yanında görünür.",
  h: 405,
  steps: traceStates.map(({ title }) => title),
  draw: (_value, step) => {
    const mark = traceMarks[step];
    const els: El[] = [
      ...plant(266, false),
      L(266, 164, 266, 287, { tone: "b", dash: true, bold: true }),
      T(mark.point[0], mark.point[1], "★", "c", { tone: "warn", bold: true }),
      L(mark.point[0] + 11, mark.point[1], 328, mark.y, { tone: "muted", thin: true }),
      T(338, mark.y, mark.text, "e", { tone: "warn", bold: true }),
    ];
    return { els, readout: [traceStates[step].detail] };
  },
});

function exampleFrames(figure: FigureDef, frames: typeof girdlingExampleFigures) {
  return Object.fromEntries(frames.map(({ title, step, alt }) => [title, {
    ...figure,
    caption: `“${figure.steps?.[step]}” aşamasının şeması.`,
    alt,
    steps: undefined,
    draw: (value: number) => figure.draw(value, step),
  }]));
}

export const phloemExperimentExampleFigures = {
  ...exampleFrames(girdlingExperimentFigure, girdlingExampleFigures),
  ...exampleFrames(carbonTracerFigure, tracerExampleFigures),
};
