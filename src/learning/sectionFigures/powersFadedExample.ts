import { seg, txt, v, type FigureDef } from "./figureKit";
import { pad, sup } from "./mathFigures062TytKit";

const base = 3;
const firstExponent = 2;
const secondExponent = 3;
const repeatedPower = 2;
const denominatorExponent = 4;
const firstTerm = base ** firstExponent;
const secondTerm = base ** secondExponent;
const numeratorExponent = firstExponent * repeatedPower + secondExponent;
const resultExponent = numeratorExponent - denominatorExponent;
const result = base ** resultExponent;

export const fadedPowerExample: FigureDef = {
  caption: "Üstteki iki tabanı 3’ün kuvveti olarak yaz. Önce boşlukları düşün, sonra işlemi adım adım aç.",
  alt: "İfade 9’un karesi çarpı 27 bölü 3’ün dördüncü kuvveti. Sonraki adımlar taban dönüşümünü, paydaki üslerin toplamını ve bölmeyi gösterir.",
  steps: ["Boşlukları düşün", "Tabanı 3 yap", "Payı birleştir", "Böl ve denetle"],
  draw: (_, step) => {
    const given = `${firstTerm}${sup(repeatedPower)} · ${secondTerm}`;
    const numerator = step < 2 ? given : `${base}${sup(numeratorExponent)}`;
    const denominator = `${base}${sup(denominatorExponent)}`;
    const stages = [
      ["9 = 3 üzeri kaç? 27 = 3 üzeri kaç? Önce iki boşluğu doldur."],
      [`${firstTerm} = ${base}${sup(firstExponent)} ve ${secondTerm} = ${base}${sup(secondExponent)}. 9’un karesini alırken ${firstExponent} · ${repeatedPower} = 4 olur.`],
      [`Paydaki iki çarpan aynı tabana geldi. Üsler ${firstExponent * repeatedPower} + ${secondExponent} = ${numeratorExponent} olarak toplanır.`],
      [`${numeratorExponent} − ${denominatorExponent} = ${resultExponent}. ${base}${sup(resultExponent)} = ${result}. Kontrol için ${result} · ${denominator} = ${firstTerm ** repeatedPower * secondTerm} yaz.`],
    ];
    return {
      els: [
        txt(v(5, 2.7), numerator, "c", { tone: "a", bold: true }),
        seg(v(2.8, 2), v(7.2, 2), { tone: "muted" }),
        txt(v(5, 1.2), denominator, "c", { tone: "b", bold: true }),
        ...(step === 0 ? [
          txt(v(1.8, 0.1), "9 = 3 üzeri □", "c"),
          txt(v(5, 0.1), "27 = 3 üzeri □", "c"),
          txt(v(8.2, 0.1), "Pay: 3 üzeri □", "c"),
        ] : []),
        ...(step === 1 ? [
          txt(v(1.8, 0.1), `${firstTerm} = ${base}${sup(firstExponent)}`, "c"),
          txt(v(5, 0.1), `${secondTerm} = ${base}${sup(secondExponent)}`, "c"),
          txt(v(8.2, 0.1), "Pay: 3 üzeri □", "c"),
        ] : []),
        ...(step === 3 ? [txt(v(5, 0.1), `${base}${sup(resultExponent)} = ${result}`, "c", { tone: "b", bold: true })] : []),
        ...pad(0, 3.5, 10, -0.65),
      ],
      readout: stages[step],
    };
  },
};
