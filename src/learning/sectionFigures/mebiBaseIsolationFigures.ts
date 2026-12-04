import { baseIsolationExampleTitle, baseIsolationStages, baseIsolationTitle } from "../mebiBaseIsolation";
import { A, L, PL, R, T, mk } from "./biologyFigures060Kit";

function building(center: number, foundationOffset: number, bodyOffset: number, isolated: boolean) {
  const x = center + bodyOffset;
  const foundation = center + foundationOffset;
  return [
    L(center, 68, center, 230, { tone: "muted", dash: true, thin: true }),
    PL([[x - 42, 93], [x, 66], [x + 42, 93], [x + 42, 176], [x - 42, 176]], { tone: "ink", fill: "muted" }),
    R(x - 22, 109, x - 6, 128, { tone: "ink" }),
    R(x + 6, 109, x + 22, 128, { tone: "ink" }),
    R(x - 12, 145, x + 12, 176, { tone: "ink" }),
    R(foundation - 68, 196, foundation + 68, 222, { tone: "b", fill: "b" }),
    ...[-32, 32].map((support) => PL([
      [x + support - 10, 176], [x + support + 10, 176],
      [foundation + support + 10, 196], [foundation + support - 10, 196],
    ], { tone: isolated ? "a" : "ink", fill: isolated ? "a" : "muted", bold: true })),
    T(center, 248, isolated ? "İzolatörlü bağlantı" : "Doğrudan bağlantı", "c", { bold: true }),
  ];
}

function isolationScene(step: number) {
  const stage = baseIsolationStages[step] ?? baseIsolationStages[0];
  return {
    els: [
      ...building(133, stage.ground, stage.ground, false),
      ...building(399, stage.ground, stage.isolated, true),
      ...(stage.ground ? [A(266, 191, 266 + stage.ground * 2, 191, "b", { bold: true })] : []),
      T(266, 292, stage.label, "c", { bold: true }),
    ],
    readout: [stage.detail],
  };
}

export const mebiBaseIsolationFigures = {
  [baseIsolationTitle]: mk({
    caption: "Aynı temel hareketinin iki bağlantıda nasıl göründüğünü karşılaştır. Kesik düşey çizgiler başlangıç konumlarıdır. Konumlar ölçeksizdir.",
    alt: "Solda temele doğrudan bağlı, sağda arada iki izolatör bulunan yapı. Temel hareket ettiğinde izolatörler eğilerek temel ile üst yapı arasında yatay farka izin verir.",
    steps: baseIsolationStages.map(({ label }) => label),
    h: 324,
    draw: (_, step) => isolationScene(step),
  }),
  [baseIsolationExampleTitle]: mk({
    caption: "İki temel sağa hareket ediyor. Sağdaki esnek bağlantıda üst yapının yatay yer değişimi temelden farklı olabiliyor.",
    alt: "Solda yapı ile temel birlikte sağa ilerlemiş. Sağda izolatörler eğilmiş ve yapı tabanı temel kadar sağa ilerlememiş.",
    h: 324,
    draw: () => isolationScene(1),
  }),
};
