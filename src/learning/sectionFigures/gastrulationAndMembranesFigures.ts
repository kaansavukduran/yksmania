import { embryonicMembranes, gastrulationStages } from "../gastrulationAndMembranes";
import { A, B, C, L, PL, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

export const gastrulationFigure = mk({
  caption: "İnsan embriyosunda ilkel çizgi ve hücre göçü. İlk adım üstten görünüş, sonraki adımlar enine kesittir. Kesitler şematiktir ve ölçekli değildir.",
  alt: "İlk adımda embriyonik diskin arka yarısına uzanan ilkel çizgi. Sonraki iki adımda hücrelerin üst katmandan geçtiği ve endoderm, mezoderm ve ektoderm sıralarını oluşturduğu kesitler.",
  h: 350,
  steps: gastrulationStages.map(stage => stage.name),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 0) {
      els.push(
        ...B(266, 42, "Epiblast · üstten", { w: 260, tone: "b" }),
        S([[266, 93], [187, 112], [156, 176], [189, 253], [266, 291], [343, 253], [374, 176], [345, 112]], { tone: "b", fill: "b", bold: true }),
        L(266, 183, 266, 262, { tone: "warn", bold: true }),
        C(266, 183, 7, { tone: "warn", fill: "warn" }),
        A(184, 206, 247, 210, "c"),
        A(347, 236, 285, 224, "c"),
        L(276, 182, 381, 179, { tone: "warn", thin: true }),
        T(393, 179, "İlkel çizgi", "e", { tone: "warn", bold: true }),
        T(266, 322, "Arka uç", "c", { tone: "muted" }),
      );
    } else {
      const top = step === 1 ? "Epiblast" : "Ektoderm";
      els.push(
        T(56, 41, "Enine kesit", "e", { bold: true }),
        T(56, 101, top, "e", { tone: "b", bold: true }),
        L(62, 132, 218, 132, { tone: "b", bold: true }),
        L(250, 132, 466, 132, { tone: "b", bold: true }),
        T(302, 102, "İlkel çizginin yeri", "e", { tone: "warn" }),
        A(235, 130, 235, step === 1 ? 239 : 188, "warn"),
        L(62, 255, 466, 255, { tone: "c", bold: true }),
        T(56, 285, "Endoderm", "e", { tone: "c", bold: true }),
      );
      if (step === 1) {
        els.push(A(235, 241, 153, 247, "c"), A(235, 241, 313, 247, "c"));
      } else {
        els.push(L(62, 195, 466, 195, { tone: "a", bold: true }));
        els.push(A(235, 186, 153, 190, "a"), A(235, 186, 313, 190, "a"));
        els.push(T(56, 219, "Mezoderm", "e", { tone: "a", bold: true }));
      }
    }
    return { els, readout: [gastrulationStages[step].detail] };
  },
});

export const embryonicMembranesFigure = mk({
  caption: "Embriyo dışı yapıların konum şeması. Her adım aynı kesitte bir yapıyı seçer. Çizim, yapıların bağlantılarını gösterir ve ölçekli değildir.",
  alt: "Dışta koryon, üstte amniyon, altta yolk kesesi ve sağdaki bağlantı sapına uzanan allantoyis. Ortada erken embriyonik disk.",
  h: 385,
  steps: embryonicMembranes.map(stage => stage.name),
  draw: (_value, step) => {
    const ink = (index: number): Tone => step === index ? "b" : "muted";
    const shapes: El[] = [
      S([[245, 77], [152, 93], [97, 157], [106, 252], [175, 311], [267, 319], [374, 285], [420, 208], [390, 124], [327, 89]], { tone: ink(0), fill: ink(0), bold: step === 0 }),
      S([[211, 211], [157, 176], [150, 139], [178, 116], [222, 113], [258, 127], [272, 162], [261, 193]], { tone: ink(1), fill: ink(1), bold: step === 1 }),
      S([[210, 203], [164, 231], [168, 265], [205, 288], [254, 282], [276, 252], [248, 212]], { tone: ink(2), fill: ink(2), bold: step === 2 }),
      PL([[251, 192], [332, 179], [389, 181], [389, 205], [327, 206], [253, 219]], { tone: "muted", fill: "muted" }),
      S([[240, 257], [253, 237], [266, 216], [308, 202], [343, 192]], { tone: ink(3), open: true, bold: step === 3 }),
      S([[177, 196], [214, 208], [251, 201], [278, 189]], { tone: "a", open: true, bold: true }),
      T(127, 337, "Embriyonik disk", "e", { tone: "a" }),
      L(184, 324, 207, 216, { tone: "a", thin: true }),
    ];
    const labelLocations = [[94, 156], [153, 135], [168, 263], [342, 192]] as const;
    const [x, y] = labelLocations[step];
    shapes.push(C(x, y, 6, { tone: "b", fill: "b" }));
    shapes.push(...B(266, 42, embryonicMembranes[step].name, { w: 252, tone: "b", text: "b", bold: true }));
    return { els: shapes, readout: [embryonicMembranes[step].detail] };
  },
});
