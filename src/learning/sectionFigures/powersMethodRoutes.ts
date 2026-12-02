import { txt, v, vec, type FigureDef } from "./figureKit";
import { pad, tn } from "./mathFigures062TytKit";

const equalPower = 2 ** 18;
const sameExponent = 2 ** 5 * 5 ** 5;
const fivePower = 5 ** 2;

const methodCases = [
  {
    label: "Eşit kuvvetler",
    prompt: "2¹⁸ ve 8⁶",
    direct: ["İki değeri hesapla", `${tn(equalPower)} = ${tn(8 ** 6)}`],
    short: ["8 = 2³", "8⁶ = (2³)⁶ = 2¹⁸"],
    check: "İki ifade aynı tabanda aynı kuvveti verir.",
  },
  {
    label: "Aynı üs",
    prompt: "2⁵ · 5⁵",
    direct: [`${2 ** 5} · ${tn(5 ** 5)}`, tn(sameExponent)],
    short: ["(2 · 5)⁵", "10⁵"],
    check: "İki kuvvetin üssü 5 olduğu için tabanları çarp ve ortak üssü koru.",
  },
  {
    label: "Ortak kuvvet",
    prompt: "5ⁿ⁺¹ − 5ⁿ",
    direct: ["n = 2 için 125 − 25", tn(5 * fivePower - fivePower)],
    short: ["5ⁿ · (5 − 1)", "4 · 5ⁿ"],
    check: "Ortak çarpanı tekrar dağıt. n = 2 için 4 · 25 = 100.",
  },
  {
    label: "Bilimsel gösterim",
    prompt: "0,00042",
    direct: ["42 ÷ 100.000", "4,2 × 10⁻⁴"],
    short: ["Ondalık virgülü 4 adım sağa al", "4,2 × 10⁻⁴"],
    check: "Katsayı 4,2, üs −4. Geri açınca başlangıç sayısı 0,00042 çıkar.",
  },
] as const;

export const powersMethodRoutes: FigureDef = {
  caption: "Aynı soruyu iki yoldan çöz. Kısa yolu kullanmadan önce hangi koşulun çalıştığını söyle.",
  alt: "Seçilen ifade üst satırda. Okun altında doğrudan ya da kısa yöntemin ara adımı ve sonucu yer alır.",
  steps: ["Doğrudan yol", "Koşula bağlı kısa yol"],
  picks: methodCases.map(({ label, check }) => ({
    label,
    title: "Geçerlilik koşulu",
    detail: [check],
  })),
  draw: (_, stage, selection = 0) => {
    const method = methodCases[selection] ?? methodCases[0];
    const [operation, result] = stage === 0 ? method.direct : method.short;
    return {
      els: [
        ...methodCases.map(({ prompt }, index) =>
          txt(v(1.15 + index * 2.55, 5.6), prompt, "c", { pick: index }),
        ),
        txt(v(5, 4.25), method.prompt, "c", { tone: "a", bold: true }),
        vec(v(5, 3.6), v(5, 2.9), { tone: "muted" }),
        txt(v(5, 2.25), operation, "c"),
        txt(v(5, 0.85), result, "c", { tone: "b", bold: true }),
        ...pad(0, 5, 10, 0),
      ],
      readout: [`${method.prompt}: ${operation} → ${result}.`],
    };
  },
};
