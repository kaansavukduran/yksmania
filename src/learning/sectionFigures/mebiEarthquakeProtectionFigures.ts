import { earthquakeHoldExampleTitle, earthquakeProtectionStages, earthquakeProtectionTitle } from "../mebiEarthquakeProtection";
import { A, C, L, PL, R, T, mk } from "./biologyFigures060Kit";

function protectionScene(step: number) {
  const stage = earthquakeProtectionStages[step] ?? earthquakeProtectionStages[0];
  const kneeling = step === 0;
  const holding = step === 2;
  return {
    els: [
      T(266, 36, stage.label, "c", { bold: true }),
      L(27, 277, 506, 277, { tone: "ink", bold: true }),
      R(171, 112, 437, 132, { tone: "ink", fill: "muted" }),
      R(188, 132, 204, 277, { tone: "ink", fill: "muted" }),
      R(398, 132, 414, 277, { tone: "ink", fill: "muted" }),
      T(304, 85, "Sağlam masa", "c"),
      ...(kneeling ? [
        C(103, 167, 20, { tone: "b", fill: "b" }),
        PL([[99, 190], [112, 206], [124, 228], [112, 249]], { tone: "b", open: true, bold: true }),
        PL([[112, 247], [116, 264], [139, 267]], { tone: "b", open: true, bold: true }),
        PL([[100, 200], [90, 229], [83, 267]], { tone: "b", open: true, bold: true }),
        A(57, 184, 57, 242, "a", { bold: true }),
      ] : [
        C(246, 195, 20, { tone: "b", fill: "b" }),
        PL([[266, 205], [302, 212], [336, 240], [324, 263]], { tone: "b", open: true, bold: true }),
        PL([[324, 263], [347, 266], [374, 266]], { tone: "b", open: true, bold: true }),
        PL([[280, 212], [266, 180], [247, 170], [235, 177]], { tone: "a", open: true, bold: true }),
        PL(holding ? [[272, 215], [230, 233], [201, 216]] : [[271, 216], [238, 243], [226, 267]], {
          tone: holding ? "a" : "b", open: true, bold: true,
        }),
        ...(holding ? [C(201, 216, 5, { tone: "a", fill: "a" })] : []),
      ]),
    ],
    readout: [stage.detail],
  };
}

export const mebiEarthquakeProtectionFigures = {
  [earthquakeProtectionTitle]: mk({
    caption: "Yakında sağlam masa bulunan bir iç mekânda korunma hareketini adım adım izle.",
    alt: "Sağlam bir masanın yanında alçalan, altına geçip başını koruyan ve bir eliyle masa ayağını tutan kişi.",
    steps: earthquakeProtectionStages.map(({ label }) => label),
    h: 310,
    draw: (_, step) => protectionScene(step),
  }),
  [earthquakeHoldExampleTitle]: mk({
    caption: "Başın ve boynun korunurken masa ayağına tutun. Sarsıntı bitene kadar pozisyonunu koru.",
    alt: "Kişi masanın altında bir koluyla başını örtüyor ve diğer eliyle sol masa ayağını tutuyor.",
    h: 310,
    draw: () => protectionScene(2),
  }),
};
