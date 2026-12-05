import { mirrorUseAt, mirrorUsesCases, mirrorUsesSolutionTitle, mirrorUsesTitle } from "../mebiMirrorUses";
import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";

const format = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

const subjectSymbols = {
  "Yüz": [
    C(265, 54, 31, { tone: "a" }),
    C(254, 49, 2.5, { fill: "a", tone: "a" }),
    C(276, 49, 2.5, { fill: "a", tone: "a" }),
    S([[254, 62], [265, 68], [277, 61]], { open: true, tone: "a" }),
  ],
  "Diş": [
    S([[241, 32], [254, 27], [265, 32], [277, 27], [290, 34], [291, 51], [281, 77], [275, 81], [270, 65], [265, 59], [260, 65], [255, 81], [249, 77], [240, 52]], { tone: "a", bold: true }),
  ],
  "Araç": [
    S([[229, 63], [229, 51], [240, 48], [249, 35], [277, 35], [290, 48], [300, 52], [302, 64]], { tone: "a", bold: true }),
    L(249, 48, 282, 48, { tone: "a" }),
    C(245, 65, 7, { tone: "a", fill: "a" }),
    C(287, 65, 7, { tone: "a", fill: "a" }),
  ],
};

function draw(distance: number, step: number) {
  const { subject, focus } = mirrorUsesCases[step] ?? mirrorUsesCases[0];
  // The slider always keeps the real object strictly inside the positive focus.
  const image = mirrorUseAt(distance, focus);
  if (!image) return { els: [] };
  const baseline = 278;
  const height = 31;
  const comparisonHeight = height * image.scale;
  return {
    els: [
      ...subjectSymbols[subject],
      T(265, 104, subject, "c", { tone: "a", bold: true }),
      L(59, baseline, 471, baseline, { tone: "muted" }),
      L(265, 127, 265, 304, { tone: "muted", dash: true, thin: true }),
      R(120, baseline - height, 157, baseline, { tone: "ink", fill: "muted" }),
      R(376, baseline - comparisonHeight, 413, baseline, { tone: "b", dash: true }),
      A(99, baseline, 99, baseline - height, "ink"),
      A(432, baseline, 432, baseline - comparisonHeight, "b", { dash: true }),
      T(138, 312, "Cisim", "c", { bold: true }),
      T(395, 312, "Sanal görüntü", "c", { bold: true, tone: "b" }),
      T(138, 350, "1 cm", "c", { tone: "ink" }),
      T(395, 350, `${format(image.scale)} cm`, "c", { tone: "b" }),
    ],
    readout: [
      `Cisim aynanın ${format(distance)} cm önünde.`,
      `Düz sanal görüntü aynanın ${format(-image.position)} cm arkasında.`,
      `1 cm’lik cisim ${format(image.scale)} cm görünür.`,
    ],
  };
}

export const mirrorUsesFigures = {
  [mirrorUsesTitle]: mk({
    caption: "Ayna kullanımını seç, sonra uzaklığı değiştir. Dikdörtgenlerin yüksekliği 1 cm’lik cisim ile düz görüntüsünün aynı ölçekteki karşılaştırmasıdır.",
    alt: "Üstte ayna örneğinin simgesi, altta cisim ve sanal görüntü yan yana. Ölçüler, sanal görüntünün yönü ve konumu şeklin altındaki listede.",
    h: 374,
    steps: mirrorUsesCases.map(({ label }) => label),
    param: { label: "Cismin aynaya uzaklığı", min: 2, max: 8, step: 1, init: 5, unit: " cm" },
    draw,
  }),
  [mirrorUsesSolutionTitle]: mk({
    caption: "1 cm’lik kesitin yanında, iki kat uzunluktaki sanal görüntünün kesikli sınırı.",
    alt: "Diş kesiti 1 cm. Düz sanal görüntü 2 cm ve aynanın 10 cm arkasında.",
    h: 374,
    draw: () => draw(5, 1),
  }),
};
