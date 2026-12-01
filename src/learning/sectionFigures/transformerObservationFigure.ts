import { transformerInputTurns, transformerModes, transformerObservation } from "../transformerObservation";
import { A, C, L, PL, R, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

function winding(x: number, turns: number, side: -1 | 1) {
  const spacing = 92 / turns;
  const points: [number, number][] = [[x, 114]];
  for (let i = 0; i < turns; i++) {
    const y = 114 + i * spacing;
    points.push([x + side * 14, y + spacing / 4], [x - side * 14, y + 3 * spacing / 4], [x, y + spacing]);
  }
  return PL(points, { open: true, bold: true, tone: side < 0 ? "a" : "b" });
}

export const transformerObservationFigure = mk({
  h: 338,
  caption: "Girişin durumunu seç. Çıkış sarımlarını değiştir ve iki sargıyı birleştiren manyetik akıyı izle. Çizgili yol çekirdekteki akıyı gösterir.",
  alt: "Solda giriş sargısı ve kaynak, sağda çıkış sargısı ve dirençli yük var. Teller ayrı devrelerde kapanır. İki sargıyı ortak çekirdek bağlar. Alttaki durum metni akı değişimini, gerilimi ve güç aktarımını açıklar.",
  steps: transformerModes.map(({ label }) => label),
  param: { label: "Çıkış sarımı", min: 2, max: 6, step: 2, init: 2, plain: true },
  draw: (turns, step) => {
    const observation = transformerObservation(step, turns);
    const alternating = observation.flux === "alternating";
    const flux = observation.flux === "steady" ? "Sabit akı"
      : alternating ? "Düzenli değişen akı" : "Kısa süre değişen akı";
    const els: El[] = [
      R(184, 89, 348, 231, { tone: "muted", fill: "muted" }),
      R(220, 112, 312, 208, { tone: "muted" }),
      R(204, 101, 328, 219, { tone: "c", dash: true }),
      winding(193, transformerInputTurns, -1), winding(339, turns, 1),
      PL([[193, 114], [91, 114], [91, 142]], { open: true, tone: "a" }),
      PL([[193, 206], [91, 206], [91, 178]], { open: true, tone: "a" }),
      PL([[339, 114], [441, 114], [441, 138]], { open: true, tone: "b" }),
      PL([[339, 206], [441, 206], [441, 183]], { open: true, tone: "b" }),
      PL([[441, 138], [453, 147], [429, 155], [453, 165], [429, 174], [441, 183]], { open: true, bold: true, tone: observation.output === "none" ? "muted" : "warn" }),
      T(90, 57, "Giriş", "c", { bold: true }),
      T(441, 57, "Çıkış", "c", { bold: true }),
      T(266, 61, "Ortak çekirdek", "c", { bold: true }),
      T(90, 244, transformerInputTurns + " sarım", "c"),
      T(441, 244, turns + " sarım", "c"),
      T(266, 250, flux, "c", { tone: "c", bold: true }),
    ];
    if (alternating) {
      els.push(C(91, 160, 18, { tone: "a" }), T(91, 160, "∿", "c", { bold: true }));
    } else {
      els.push(L(91, 142, 91, 157, { tone: "a" }), L(91, 164, 91, 178, { tone: "a" }),
        L(75, 157, 107, 157, { tone: "a", bold: true }), L(81, 164, 101, 164, { tone: "a", bold: true }));
    }
    if (observation.output !== "none") {
      els.push(A(206, 288, 326, 288, "b", { bold: true }), T(266, 319, "Enerji aktarımı", "c"));
    }
    if (observation.loss) els.push(T(440, 319, "Isı kaybı", "c", { tone: "warn" }));
    const output = observation.output === "none" ? "İkincilde indüksiyon gerilimi yok."
      : observation.output === "transient" ? "İkincilde kısa süreli gerilim oluşur."
        : "İkincilde alternatif gerilim oluşur.";
    const readout = [flux + ".", output];
    if (observation.loss) {
      readout.push("Kayıplı modelde çıkış gücü giriş gücünden küçüktür. Farkın bir kısmı ısınmaya gider.");
    } else if (alternating) {
      const voltage = observation.relation === 0 ? "İdeal modelde giriş ve çıkış gerilimleri eşit."
        : `İdeal modelde çıkış gerilimi giriş gerilimine göre ${observation.relation < 0 ? "daha küçük" : "daha büyük"}.`;
      readout.push(voltage, "Bağlı yükte çıkış akımı vardır ve giriş gücü çıkış gücüne eşittir.");
    }
    return { els, readout };
  },
});
