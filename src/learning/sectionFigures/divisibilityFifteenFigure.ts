import { divisibilityFifteen, divisibilityPrefixes } from "../divisibilityFifteen";
import { R, T, mk } from "./biologyFigures060Kit";

export const divisibilityFifteenFigure = mk({
  h: 257,
  caption: "Son basamağı değiştir. Solda rakam toplamı ile 3 koşulunu, sağda son basamak ile 5 koşulunu denetle.",
  alt: "Üç basamaklı sayı üstte. Altta 3’e ve 5’e bölünebilme koşullarını ayrı gösteren iki kart. İki koşulun durumu ve 15’e bölünebilme sonucu metin olarak da verilir.",
  steps: divisibilityPrefixes.map((prefix) => prefix + "□"),
  param: { label: "Son basamak", min: 0, max: 9, step: 1, init: 0, plain: true },
  draw: (digit, step) => {
    const prefix = divisibilityPrefixes[step] ?? divisibilityPrefixes[0];
    const result = divisibilityFifteen(prefix, digit);
    const side = [
      { x: 137, title: "3’e bölünebilme", note: "Rakam toplamı " + result.digitSum, passes: result.byThree },
      { x: 395, title: "5’e bölünebilme", note: "Son basamak " + digit, passes: result.byFive },
    ];
    return { els: [
      ...String(result.value).split("").flatMap((value, i) => {
        const x = 168 + i * 98;
        return [R(x - 34, 19, x + 34, 82, { tone: i === 2 ? "a" : "muted", fill: i === 2 ? "a" : undefined }),
          T(x, 51, value, "c", { bold: true })];
      }),
      ...side.flatMap(({ x, title, note, passes }) => [
        R(x - 111, 115, x + 111, 224, { tone: passes ? "a" : "muted" }),
        T(x, 143, title, "c", { bold: true }),
        T(x, 171, note, "c"),
        T(x, 200, passes ? "Sağlar" : "Sağlamaz", "c", { bold: true, tone: passes ? "a" : "ink" }),
      ]),
    ], readout: [
      `${result.digitSum}, 3’e ${result.byThree ? "tam bölünür" : "tam bölünmez"}.`,
      `Son basamak ${digit}. 5’e bölünme koşulu ${result.byFive ? "sağlanır" : "sağlanmaz"}.`,
      `${result.value}, 15’e ${result.byFifteen ? "tam bölünür" : "tam bölünmez"}.`,
    ] };
  },
});
