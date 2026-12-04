import { oxygenCurve019, type AffinityState019 } from "../forge019Biology";
import { fmt, type El, type Tone } from "./figureKit";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

const curves: ReadonlyArray<{ state: AffinityState019; ph: string; tone: Tone; dash?: true }> = [
  { state: "high", ph: "7,6", tone: "c", dash: true },
  { state: "normal", ph: "7,4", tone: "b" },
  { state: "low", ph: "7,2", tone: "warn", dash: true },
];

const xAt = (pressure: number) => 89 + 3.9 * pressure;
const yAt = (saturation: number) => 275 - 2.22 * saturation;

export const oxygenPhFigure = mk({
  caption: "Aynı oksijen basıncında üç pH durumunu karşılaştır. Çizgi ve değerler yaklaşık Hill öğretim modelinden hesaplanır.",
  alt: "Yatay eksen O₂ basıncı, düşey eksen hemoglobin doygunluğu. Aynı basınçta yüksek pH eğrisi üstte, orta pH eğrisi ortada, düşük pH eğrisi altta. Kesik dikey çizgi seçilen basıncı gösterir. Altındaki metinde üç doygunluk değeri yazılıdır.",
  h: 360,
  param: { label: "Model O₂ basıncı", min: 10, max: 100, step: 1, init: 35, unit: " mmHg" },
  draw: (pressure) => {
    const x = xAt(pressure);
    const els: El[] = [
      A(xAt(0), yAt(0), xAt(0), 42),
      A(xAt(0), yAt(0), xAt(100) + 7, yAt(0)),
      T(139, 24, "Doygunluk (%)", "e", { bold: true }),
      T(289, 340, "O₂ basıncı (mmHg)", "c", { bold: true }),
      L(x, yAt(0), x, yAt(100), { tone: "a", dash: true }),
    ];
    for (const tick of [25, 50, 75, 100]) {
      const y = yAt(tick);
      els.push(L(xAt(0) - 7, y, xAt(0), y), T(xAt(0) - 15, y, String(tick), "w"));
    }
    for (const tick of [0, 25, 50, 75, 100]) {
      const xTick = xAt(tick);
      els.push(L(xTick, yAt(0), xTick, yAt(0) + 7), T(xTick, yAt(0) + 26, String(tick)));
    }
    const readout = curves.map(({ state, ph, tone, dash }) => {
      const { saturation } = oxygenCurve019(pressure, state);
      const points: [number, number][] = Array.from({ length: 51 }, (_, index) => {
        const coordinate = index * 2;
        return [xAt(coordinate), yAt(oxygenCurve019(coordinate, state).saturation)];
      });
      els.push(PL(points, { open: true, bold: true, tone, dash }));
      els.push(C(x, yAt(saturation), 5, { tone, fill: tone }));
      return `pH ${ph}: %${fmt(saturation, 1)} doygunluk`;
    });
    return { els, readout };
  },
});
