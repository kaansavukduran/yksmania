import { longSolenoidField, solenoidCases, solenoidDensityExampleTitle, solenoidDensityTitle } from "../solenoidDensity";
import { fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function draw(index: number, current: number) {
  const { turns, length } = solenoidCases[index];
  const density = turns / length;
  const field = longSolenoidField(turns, length, current) * 1000;
  const count = turns / 50;
  const half = length * 7.5;
  const els: El[] = [
    seg(v(-half - .25, 0), v(half + .25, 0), { tone: "muted", dash: true }),
    txt(v(0, 1.92), `${turns} sarım · ${fmt(current, 0)} A`, "c", { bold: true }),
    ...Array.from({ length: count }, (_, index) => {
      const cx = -half + (2 * half * (index + .5)) / count;
      const loop = Array.from({ length: 25 }, (_, point) => {
        const angle = (point * 2 * Math.PI) / 24;
        return v(cx + .085 * Math.cos(angle), .85 * Math.sin(angle));
      });
      return poly(loop, { tone: "a", open: true, thin: true, smooth: true });
    }),
    seg(v(-half, -1.17), v(half, -1.17), { tone: "muted" }),
    seg(v(-half, -1.05), v(-half, -1.29), { tone: "muted" }),
    seg(v(half, -1.05), v(half, -1.29), { tone: "muted" }),
    txt(v(0, -1.5), `L = ${fmt(length, 2)} m`, "c", { small: true }),
    txt(v(0, -2.13), `B ≈ ${fmt(field, 2)} mT`, "c", { small: true, bold: true, tone: "c" }),
    txt(v(-3.43, 1.23), " ", "c"),
    txt(v(3.43, -2.3), " ", "c"),
  ];
  if (current > 0) {
    const arrowLength = .19 + .083 * field;
    for (const y of [-.34, .34]) {
      els.push(vec(v(-arrowLength, y), v(arrowLength, y), { tone: "c", bold: true }));
    }
  }
  return {
    els,
    readout: [`N/L = ${fmt(density, 0)} sarım/m. B yaklaşık ${fmt(field, 2)} mT.`],
  };
}

export const solenoidDensityFigures = {
  [solenoidDensityTitle]: {
    caption: "Uzunluk ve sarım sayısı görselde birlikte değişir. İki ok, yalnız uzun bobinin orta bölgesindeki alanı gösterir.",
    alt: "Uzunluğu ve sarım sayısı seçilen hava çekirdekli bobin. Orta bölümdeki alan okları akıma ve sarım yoğunluğuna göre değişir.",
    steps: solenoidCases.map(item => item.label),
    param: { label: "Bobin akımı", unit: " A", min: 0, max: 3, step: 1, init: 2 },
    draw: (current, step) => draw(step, current),
  },
  [solenoidDensityExampleTitle]: {
    caption: "İlk ve iki kat uzatılan bobini sırayla aç. İki ekranda da temsilî sarımlar eşit yoğunluktadır.",
    alt: "İki hava çekirdekli uzun bobinin sarım yoğunluğu ve 2 amperde orta bölge alanı karşılaştırılır.",
    steps: ["250 sarım ve 0,20 m", "500 sarım ve 0,40 m"],
    draw: (_unused, step) => draw(step === 0 ? 0 : 2, 2),
  },
} satisfies Record<string, FigureDef>;
