import { historicalCrafts, scienceEvidenceSteps } from "../mebiChemistryHistory";
import { txt, v, vec, type El, type FigureDef } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

export const mebiHistoricalCraftsFigure: FigureDef = {
  caption: "Bir tarihsel bağlam seç. Malzeme örneğini ve onunla ilişkilendirilen işlemi ayrı kutularda oku.",
  alt: "Üstte seçilen tarihsel bağlam. Alttaki iki kutuda malzeme veya ürün ile işlem örneği yer alır.",
  steps: historicalCrafts.map(({ label }) => label),
  draw: (_value, step) => {
    const { label, object, process, detail } = historicalCrafts[step];
    return {
      els: [
        box(2.18, 1.7, 5.37, 2.55, "a"), txt(v(3.775, 2.125), label, "c", { small: true, bold: true }),
        box(0.12, 0.15, 3.43, 0.98, "b"), txt(v(1.775, 0.565), object, "c", { small: true, bold: true }),
        box(4.12, 0.15, 7.43, 0.98, "c"), txt(v(5.775, 0.565), process, "c", { small: true, bold: true }),
        vec(v(3.22, 1.66), v(1.88, 1.07), { tone: "ink", thin: true }),
        vec(v(4.33, 1.66), v(5.67, 1.07), { tone: "ink", thin: true }),
        txt(v(1.775, -0.09), "Malzeme veya ürün", "s", { small: true }),
        txt(v(5.775, -0.09), "İşlem", "s", { small: true }),
        ...pad(-0.35, 2.94, 7.93, -0.54),
      ],
      readout: [detail],
    };
  },
};

export const mebiScienceEvidenceFigure: FigureDef = {
  caption: "Gözlem, ölçüm ve sınama arasında ilerle. Her adımın hangi bilgiyi verdiğini karşılaştır.",
  alt: "Üç bağlı kutu gözlemi, ölçümü ve sınamayı gösterir. Seçili adımın kanıt türü aşağıda yazılıdır.",
  steps: scienceEvidenceSteps.map(({ label }) => label),
  draw: (_value, step) => {
    const { evidence, detail } = scienceEvidenceSteps[step];
    const els: El[] = [];
    scienceEvidenceSteps.forEach(({ label }, index) => {
      const x = index * 2.15;
      els.push(box(x, 0.35, x + 1.68, 1.16, index === step ? "a" : "muted"));
      els.push(txt(v(x + 0.84, 0.755), label, "c", { small: true, bold: index === step }));
    });
    els.push(vec(v(1.74, 0.755), v(2.09, 0.755), { tone: "ink", thin: true }));
    els.push(vec(v(3.89, 0.755), v(4.24, 0.755), { tone: "ink", thin: true }));
    els.push(txt(v(2.99, -0.07), evidence, "s", { small: true, bold: true }));
    els.push(...pad(-0.32, 1.61, 6.29, -0.58));
    return { els, readout: [detail] };
  },
};
