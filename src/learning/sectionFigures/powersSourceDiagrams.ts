import { power039Fraction, power039LogPoint, power039ScientificInput } from "../powersSource039Model";
import { pt, seg, txt, v, vec, type FigureDef } from "./figureKit";
import { cell, nf, pad, sup } from "./mathFigures062TytKit";

export const powerAnatomyFigure: FigureDef = {
  caption: "Tabanı ve üssü ayrı göster. Üssü değiştirince çarpım satırındaki 2’lerin sayısını izle.",
  alt: "Üstte 2 tabanı ile üst simge olarak üs. Alt sıradaki hücreler aynı 2 çarpanının kaç kez kullanıldığını gösterir.",
  param: { label: "Çarpan sayısı", min: 1, max: 5, step: 1, init: 4 },
  draw: (exponent) => {
    const factors = Array.from({ length: exponent }, () => "2");
    const span = 1.85;
    const first = 5 - ((exponent - 1) * span) / 2;
    return {
      els: [
        txt(v(4.8, 3.3), "2", "c", { tone: "a", bold: true }),
        txt(v(5.5, 3.82), String(exponent), "c", { tone: "b", bold: true }),
        txt(v(1.85, 3.28), "taban", "c", { tone: "a" }),
        txt(v(7.95, 3.84), "üs", "c", { tone: "b" }),
        vec(v(2.7, 3.28), v(4.16, 3.28), { tone: "a", thin: true }),
        vec(v(7.3, 3.84), v(6.01, 3.84), { tone: "b", thin: true }),
        ...factors.flatMap((factor, i) => {
          const x = first + span * i;
          return [
            ...cell(x - 0.5, 0.7, 1, 1, factor, "a", { small: false }),
            ...(i + 1 < exponent ? [txt(v(x + span / 2, 1.2), "·", "c")] : []),
          ];
        }),
        ...pad(-0.5, 4.5, 10.5, 0),
      ],
      readout: [
        `Taban 2. Üs ${exponent}: çarpımda ${exponent} tane 2 var.`,
        `2${sup(exponent)} = ${factors.join(" · ")}${exponent === 1 ? "" : ` = ${2 ** exponent}`}.`,
      ],
    };
  },
};

const sourceScaleCases = [
  { title: "810 milyon", coefficient: power039Fraction(81, 10), exponent: 8, notation: "8,1 × 10⁸" },
  { title: "0,00042", coefficient: power039Fraction(42, 10), exponent: -4, notation: "4,2 × 10⁻⁴" },
] as const;
const minExponent = -6;
const maxExponent = 9;
const axisWidth = 12;
const tickExponents = [-6, -3, 0, 3, 6, 9];

export const sourceLogAxis: FigureDef = {
  caption: "Her eşit aralık 10’un üssünü 3 artırır. Değer 1000 katına çıkar. İki sayı için işaretin aynı ölçek üzerinde nerede durduğunu bul.",
  alt: "10 üzeri eksi 6 ile 10 üzeri 9 arasında altı eşit aralıklı işaret. Seçilen sayı gerçek logaritmik konumunda işaretlenir.",
  steps: sourceScaleCases.map(({ title }) => title),
  draw: (_, step) => {
    const entry = sourceScaleCases[step];
    const value = power039ScientificInput(entry.coefficient, entry.exponent);
    if (!value.ok) throw new Error("SOURCE_LOG_SCALE_VALUE");
    const point = power039LogPoint(value.value, minExponent, maxExponent, axisWidth, 0);
    if (!point.ok || point.clipped) throw new Error("SOURCE_LOG_SCALE_POSITION");
    const x = point.x;
    return {
      els: [
        seg(v(0, 0), v(axisWidth, 0), { tone: "muted" }),
        ...tickExponents.flatMap((e) => {
          const at = axisWidth * (e - minExponent) / (maxExponent - minExponent);
          return [
            seg(v(at, -0.13), v(at, 0.13), { tone: "muted" }),
            txt(v(at, -0.3), `10${sup(e)}`, "s", { small: true }),
          ];
        }),
        pt(v(x, 0), undefined, "n", "b"),
        seg(v(x, 0.21), v(x, 1.08), { tone: "b", thin: true }),
        txt(v(x, 1.3), entry.notation, step === 0 ? "nw" : "ne", { tone: "b", bold: true }),
        ...pad(-0.8, 2.2, axisWidth + 0.8, -1.1),
      ],
      readout: [
        `${entry.notation} = ${entry.title}. Logaritmik konumu yaklaşık ${nf(point.exponentPositionApprox, 4)}.`,
        "İşaretin yatay konumu sayının kendisiyle değil, 10’un bu sayıyı veren üssüyle belirlenir.",
      ],
    };
  },
};
