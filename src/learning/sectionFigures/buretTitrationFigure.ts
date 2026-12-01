import { buretEquivalenceML, buretTitration } from "../buretTitration";
import { ball, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const x = (mL: number) => mL * 0.235;
const y = (pH: number) => pH * 0.51;
const curve = Array.from({ length: 401 }, (_, i) => {
  const mL = i / 10;
  return v(x(mL), y(buretTitration(mL).pH));
});

export const buretTitrationFigure: FigureDef = {
  caption: "Çözümlü örneğin 25,0 mL HCl ve 0,100 M NaOH verileri, 25 °C ideal model. Büret okumasının farkı 20,00 mL. Eşdeğerlik çizgisi bu hacmi gösterir.",
  alt: "Eklenen NaOH hacmi yatay, pH düşey eksende. Eğri 20 mL civarında dikleşir ve pH 7 çizgisini geçer. Seçilen hacimdeki pH ve iyon miktarları altta yazılı.",
  param: { label: "Örnekte eklenen NaOH", min: 0, max: 40, step: 1, init: buretEquivalenceML, unit: " mL" },
  draw: (mL) => {
    const f = buretTitration(mL);
    const els: El[] = [
      vec(v(0, 0), v(x(43), 0), { tone: "ink" }),
      vec(v(0, 0), v(0, y(14.5)), { tone: "ink" }),
      seg(v(0, y(7)), v(x(40), y(7)), { tone: "muted", dash: true, thin: true }),
      seg(v(x(buretEquivalenceML), 0), v(x(buretEquivalenceML), y(14)), { tone: "muted", dash: true, thin: true }),
      poly(curve, { tone: "c", open: true, bold: true }),
      ball(v(x(mL), y(f.pH)), 0.13, "a"),
      txt(v(0, y(15)), "pH", "n", { small: true }),
      txt(v(x(20), -1.13), "Eklenen NaOH (mL)", "c", { small: true }),
      txt(v(x(buretEquivalenceML), y(14.4)), "Eşdeğerlik", "n", { small: true, bold: true }),
    ];
    for (const volume of [0, 10, 20, 30, 40]) els.push(txt(v(x(volume), -0.38), String(volume), "c", { small: true }));
    for (const level of [1, 7, 13]) els.push(txt(v(-0.30, y(level)), String(level), "w", { small: true }));
    return {
      els,
      readout: [
        `${mL} mL NaOH: ${fmt(f.baseMillimoles, 2)} mmol OH⁻. Başlangıç H⁺ miktarı ${fmt(f.acidMillimoles, 2)} mmol. pH ≈ ${fmt(f.pH, 2)}.`,
        f.excessMillimoles === 0
          ? "Eşdeğerlikte iki miktar eşit. Bu kuvvetli asit ve kuvvetli baz örneğinde pH = 7."
          : `Artan ${f.excessMillimoles > 0 ? "H⁺" : "OH⁻"}: ${fmt(Math.abs(f.excessMillimoles), 2)} mmol. Toplam hacim ${f.resultingVolumeML} mL.`,
      ],
    };
  },
};
