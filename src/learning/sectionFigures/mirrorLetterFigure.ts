import { mirrorLetterCount, mirrorLetterFirst } from "../mirrorLetterCount";
import { PL, R, T, mk } from "./biologyFigures060Kit";

const columns = [66, 166, 266, 366, 466];

export const mirrorLetterFigure = mk({
  h: 247,
  caption: "Başlangıç türünü ve sesli harf çeşidini seç. Üstteki iki bağ, aynı harfi taşıyan ayna çiftlerini gösterir. Her çifti bir kez say.",
  alt: "Beş kutu soldan sağa dizili. Birinci ve beşinci, ikinci ve dördüncü kutu üstten ayrı bağlarla eşleşir. Ortada üçüncü kutu bağımsızdır. Her kutunun harf türü ve seçim sayısı metin olarak verilir.",
  steps: [...mirrorLetterFirst],
  param: { label: "Sesli harf çeşidi", min: 1, max: 4, step: 1, init: 2, plain: true },
  draw: (vowels, step) => {
    const { outer, inner, outerType, innerType, count } = mirrorLetterCount(vowels, step === 1);
    const type = [outerType, innerType, outerType, innerType, outerType];
    const choice = [`${outer} seçim`, `${inner} seçim`, `${outer} seçim`, "2 ile eş", "1 ile eş"];
    return {
      els: [
        PL([[66, 108], [66, 54], [466, 54], [466, 108]], { open: true, tone: "a" }),
        PL([[166, 108], [166, 85], [366, 85], [366, 108]], { open: true, tone: "b" }),
        T(266, 30, "1 ve 5", "c", { tone: "a", bold: true }),
        T(266, 70, "2 ve 4", "c", { tone: "b", bold: true }),
        ...columns.flatMap((x, i) => [
          R(x - 43, 110, x + 43, 166, { tone: i === 2 ? "ink" : i % 2 ? "b" : "a" }),
          T(x, 139, type[i], "c", { bold: true }),
          T(x, 201, choice[i], "c"),
        ]),
      ],
      readout: [
        `Sıra: ${type.map((label) => label.toLocaleLowerCase("tr-TR")).join(", ")}.`,
        `Üç bağımsız seçim: ${outer} × ${inner} × ${outer} = ${count} diziliş.`,
      ],
    };
  },
});
