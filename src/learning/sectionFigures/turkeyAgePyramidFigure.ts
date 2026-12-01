import {
  populationNumber, turkeyAgeGroups, turkeyAgePyramidDate,
  turkeyAgePyramidLimit, turkeyAgePyramidStages, turkeyAgePyramidUnit,
} from "../turkeyAgePyramid";
import { poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

const ageColumnEnd = 1.05;
const x = (millions: number, side: -1 | 1) => side * (ageColumnEnd + millions);

function bar(value: number, side: -1 | 1, y: number, tone: Tone, highlighted: boolean): El {
  const left = x(0, side);
  const right = x(value / turkeyAgePyramidUnit, side);
  return poly([v(left, y - 0.37), v(right, y - 0.37), v(right, y + 0.37), v(left, y + 0.37)], {
    tone, fill: tone, bold: highlighted, thin: !highlighted,
  });
}

export const turkeyAgePyramidFigure: FigureDef = {
  caption: `Eurostat demo_pjan, Türkiye, ${turkeyAgePyramidDate}. Yaş satırlarını adım adım ekle. İki tarafta ortak ölçek milyon kişi.`,
  alt: "Nüfus piramidinde yaş grupları merkezde. Erkek sayıları sola, kadın sayıları sağa çiziliyor. Her iki taraf 0–8 milyon kişi ölçeğinde. Satırların kesin sayıları erişilebilir tabloda ve seçili adımın açıklamasında.",
  steps: turkeyAgePyramidStages.map(({ label }) => label),
  draw: (_values, step) => {
    const n = turkeyAgePyramidStages[step].rows;
    const top = turkeyAgeGroups.length;
    const els: El[] = [];
    for (const side of [-1, 1] as const) {
      for (let m = 0; m <= turkeyAgePyramidLimit; m += 2) {
        const anchor = x(m, side);
        els.push(seg(v(anchor, 0.48), v(anchor, top + 0.45), { tone: "muted", thin: true }));
        els.push(txt(v(anchor, -0.45), String(m), "c", { small: true }));
      }
    }
    els.push(txt(v(0, top + 1.05), "Yaş", "c", { bold: true }));
    els.push(txt(v(-4.6, top + 1.05), "Erkek", "c", { tone: "b", bold: true }));
    els.push(txt(v(4.6, top + 1.05), "Kadın", "c", { tone: "c", bold: true }));
    els.push(txt(v(0, -1.63), "Milyon kişi", "c", { small: true }));
    turkeyAgeGroups.forEach((group, i) => {
      const y = i + 1;
      els.push(txt(v(0, y), group.age, "c", { small: true, bold: i === n - 1 }));
      if (i >= n) return;
      els.push(bar(group.male, -1, y, "b", i === n - 1), bar(group.female, 1, y, "c", i === n - 1));
    });
    const row = turkeyAgeGroups[n - 1];
    return {
      els,
      readout: [
        `${row.age} yaş: erkek ${populationNumber.format(row.male)}, kadın ${populationNumber.format(row.female)} kişi.`,
        n === turkeyAgeGroups.length
          ? "On bir satır tamam. Son satır 100 yaş ve üzerini birlikte gösterir."
          : `Çizilen yaş satırı ${n}/${turkeyAgeGroups.length}. Sonraki gruplar eklenirken ölçek sabit kalır.`,
      ],
    };
  },
};
