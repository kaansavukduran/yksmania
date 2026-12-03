import { carbonSupplyPlateau, carbonSupplyRate } from "../photosynthesisCarbonSupply";
import { A, C, L, mk, PL, T } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const x = (value: number) => 62 + 39 * value;
const y = (value: number) => 238 - 12.2 * value;

export const carbonSupplyFigure = mk({
  caption: "CO₂’yi tek başına değiştir. Temsilî modelde ışık ve sıcaklık sabitken yükselen ve yatay aralıkları karşılaştır.",
  alt: "Bağıl CO₂ yatay eksende, göreli fotosentez hızı düşey eksende. Çizgi önce yükselir. Örnek eşikten sonra sabit hızla ilerleyen yatay çizgi vardır.",
  h: 326,
  param: { label: "Bağıl CO₂ düzeyi", min: 0, max: 10, step: 1, init: 2, plain: true },
  draw: (level) => {
    const rate = carbonSupplyRate(level);
    const els: El[] = [
      A(62, 238, 494, 238), A(62, 238, 62, 59),
      T(62, 33, "Göreli fotosentez hızı", "e", { bold: true }),
      T(477, 302, "Bağıl CO₂", "w", { bold: true }),
      PL([[x(0), y(0)], [x(carbonSupplyPlateau), y(carbonSupplyRate(carbonSupplyPlateau))], [x(10), y(carbonSupplyRate(10))]], { tone: "c", open: true, bold: true }),
      L(x(carbonSupplyPlateau), 238, x(carbonSupplyPlateau), y(carbonSupplyRate(carbonSupplyPlateau)), { tone: "muted", dash: true, thin: true }),
      C(x(level), y(rate), 6, { tone: "ink", fill: "ink", bold: true }),
      T(421, 67, "Plato", "c", { tone: "c", bold: true }),
    ];
    for (const tick of [0, 2, 4, 6, 8, 10]) els.push(T(x(tick), 256, String(tick), "c", { tone: "muted" }));
    for (const tick of [0, 4, 8, 12]) els.push(T(45, y(tick), String(tick), "w", { tone: "muted" }));
    return { els, readout: [`Bağıl CO₂ ${level}, fotosentez hızı ${rate} göreli birim.`, level < carbonSupplyPlateau ? "Yükselen aralık. CO₂ artışına hız yanıt veriyor." : "Yatay aralık. Modelde ek CO₂ hızı artırmıyor."] };
  },
});
