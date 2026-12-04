import { adenosineForms, atpCycleDirections } from "../adenosineCycleEvidence";
import { A, B, C, L, PL, T, mk } from "./biologyFigures060Kit";

export const phosphateNumberFigure = mk({
  h: 290,
  caption: "Dört yapının aynı ölçekte nitel çizimi. Riboza ve fosfatlara ait bağlar farklı çizgi kalınlığıyla gösterilir.",
  alt: "İki halkalı adenin ve tek halkalı riboz solda. Her İleri adımında sağa bir daire biçiminde fosfat eklenir. Adenozin, AMP, ADP ve ATP sırasıyla sıfır, bir, iki ve üç fosfatla gösterilir.",
  steps: adenosineForms.map(({ name }) => name),
  draw: (_value, step) => {
    const { name, longName, phosphates } = adenosineForms[step];
    const phosphateXs = [315, 396, 477].slice(0, phosphates);
    const labels = ["α", "β", "γ"];
    return {
      els: [
        PL([[22, 120], [45, 81], [91, 81], [114, 120], [91, 159], [45, 159]], { tone: "b", fill: "b" }),
        PL([[91, 81], [126, 58], [155, 85], [148, 115], [114, 120]], { tone: "b", fill: "b" }),
        L(148, 115, 184, 120, { tone: "ink" }),
        PL([[184, 120], [207, 82], [253, 95], [260, 139], [217, 161]], { tone: "c", fill: "c" }),
        T(82, 186, "Adenin", "c", { bold: true }),
        T(223, 186, "Riboz", "c", { bold: true }),
        ...phosphateXs.flatMap((x, index) => [
          L(index === 0 ? 257 : phosphateXs[index - 1] + 23, 120, x - 23, 120, { tone: "warn", bold: index > 0 }),
          C(x, 120, 23, { tone: "warn", fill: "warn" }),
          T(x, 120, labels[index], "c", { bold: true }),
          T(x, 186, "Fosfat", "c"),
        ]),
        ...B(266, 244, `${name} · ${phosphates} fosfat`, { w: 360, tone: "a", bold: true }),
      ],
      readout: [`${longName}. Fosfat sayısı ${phosphates}.`, `Fosfatlar arasındaki fosfoanhidrit bağı sayısı ${Math.max(0, phosphates - 1)}.`],
    };
  },
});

export const atpCycleFigure = mk({
  h: 348,
  caption: "Moleküller üst satırda. Enerji aktarımı alt okla ayrı gösterilir. Pi, inorganik fosfattır.",
  alt: "Üstte giren ve çıkan molekül kutularını birleştiren yatay ok. Hidrolizde ATP ve sudan ADP ve fosfat oluşur, enerji oku aşağı gider. Fosforilasyonda ADP ve fosfattan ATP ve su oluşur, enerji oku yukarı gider.",
  steps: atpCycleDirections.map(({ name }) => name),
  draw: (_value, step) => {
    const direction = atpCycleDirections[step];
    const top = 116;
    const bottom = 251;
    return {
      els: [
        T(266, 43, direction.name, "c", { bold: true }),
        ...B(110, top, direction.inputs, { w: 176, bold: true, tone: "b" }),
        A(206, top, 326, top, "c", { bold: true }),
        ...B(422, top, direction.outputs, { w: 176, bold: true, tone: "b" }),
        direction.energyEnters ? A(266, bottom - 30, 266, top + 20, "a") : A(266, top + 20, 266, bottom - 27, "a"),
        ...B(266, bottom, direction.energyLabel, { w: 328, tone: "a", bold: true }),
        T(266, 308, "Madde ve enerji aktarımı", "c", { tone: "muted" }),
      ],
      readout: [`${direction.inputs} → ${direction.outputs}`, direction.detail],
    };
  },
});

export const substratePhosphateFigure = mk({
  h: 340,
  caption: "Turuncu daire aktarılan fosfattır. İleri düğmesiyle aynı fosfatı substrattan ATP’ye kadar izle.",
  alt: "Başlangıçta organik ara ürün solda bir fosfat taşır, ADP sağdadır. Son durumda sol tarafta fosfatı ayrılmış ara ürün, sağda aktarılan fosfatı taşıyan ATP görünür.",
  steps: ["Fosfatlı ara ürün ve ADP", "Fosfat aktarılır"],
  draw: (_value, step) => {
    const transferred = step === 1;
    const phosphateX = transferred ? 395 : 136;
    return {
      els: [
        T(266, 38, "Doğrudan fosfat aktarımı", "c", { bold: true }),
        C(phosphateX, 112, 27, { tone: "a", fill: "a" }),
        T(phosphateX, 112, "P", "c", { tone: "a", bold: true }),
        L(phosphateX, 140, phosphateX, 173, { tone: "a", bold: true }),
        ...B(136, 211, `${transferred ? "Fosfatı ayrılmış" : "Fosfatlı"}\norganik ara ürün`, { w: 226, tone: "c", bold: true }),
        ...B(395, 211, transferred ? "ATP · 3 fosfat" : "ADP · 2 fosfat", { w: 194, tone: "b", bold: true }),
        A(178, 112, 352, 112, "muted"),
        T(266, 301, "Aktarımı enzim sağlar", "c"),
      ],
      readout: [transferred ? "Fosfat ADP’ye geçti. Son ürün ATP üç fosfat taşır." : "Ayrı organik ara ürün bir fosfat taşır. ADP iki fosfatla gösterilir."],
    };
  },
});
