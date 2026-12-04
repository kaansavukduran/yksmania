import { modelCharge, twoSphereInduction, twoSphereInductionExampleTitle, twoSphereInductionTitle, twoSphereStages } from "../twoSphereInduction";
import { ball, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(rodSign: number, stage: number, selectable = false) {
  const state = twoSphereInduction(rodSign, stage);
  const nearCenter = state.separated ? -1.44 : -0.72;
  const farCenter = state.separated ? 1.44 : 0.95;
  const symbol = rodSign < 0 ? "−" : "+";
  const electronMovesRight = rodSign < 0;
  const start = electronMovesRight ? nearCenter : farCenter;
  const end = electronMovesRight ? farCenter : nearCenter;

  return {
    els: [
      ...(selectable ? ["Negatif çubuk", "Pozitif çubuk"].map((label, pick) =>
        txt(v(pick === 0 ? -1.62 : 1.62, 2.80), label, "c", { small: true, bold: (pick === 0) === (rodSign < 0), pick })
      ) : []),
      seg(v(-2.65, -1.54), v(2.65, -1.54), { tone: "ink" }),
      seg(v(nearCenter, -0.55), v(nearCenter, -1.54), { tone: "muted", bold: true }),
      seg(v(farCenter, -0.8), v(farCenter, -1.54), { tone: "muted", bold: true }),
      ball(v(nearCenter, 0), .72, "muted", "K"),
      ball(v(farCenter, 0), .95, "muted", "L"),
      txt(v(nearCenter - 0.44, -2.12), modelCharge(state.near), "c", { bold: true, small: true }),
      txt(v(farCenter + 0.35, -2.12), modelCharge(state.far), "c", { bold: true, small: true }),
      ...(state.rodNear ? [
        seg(v(-2.27, 1.49), v(-1.21, 1.49), { tone: "b" as const, bold: true }),
        txt(v(-1.74, 1.96), `Çubuk (${symbol})`, "c", { small: true }),
        vec(v(start, 1.04), v(end, 1.04), { tone: "a" as const, bold: true }),
        txt(v(0, 1.51), "e⁻", "c", { small: true }),
      ] : [txt(v(0, 1.97), stage === 0 ? "Çubuk uzakta" : "Çubuk uzaklaştırıldı", "c", { small: true })]),
    ],
    readout: [
      `K ${modelCharge(state.near)}, L ${modelCharge(state.far)}. İki kürenin toplamı 0.`,
      stage === 1 ? `Çubuk gövdeye değmez. Elektronlar ${electronMovesRight ? "K’den L’ye" : "L’den K’ye"} geçer.`
        : stage === 2 ? "Çubuk çekilmeden önce küreler ayrıldı. Zıt yükler kaldı."
        : stage === 3 ? "Çubuk çekildiğinde küreler hâlâ temas ediyordu. Sonra ayrılan küreler nötr."
        : "Küreler birbirine değer, çubuk uzaktadır.",
    ],
  };
}

export const twoSphereInductionFigures = {
  [twoSphereInductionTitle]: {
    caption: "K’ye değmeden yaklaştırılan çubuğun işaretini ve küreleri ayırma sırasını değiştir.",
    alt: "Yalıtkan ayaktaki K ve L iletken küreleri, yaklaşan çubuk ve elektron oku. Adım ve işaret değiştikçe K ve L’nin net yükleri yenilenir.",
    steps: [...twoSphereStages],
    picks: [
      { label: "Negatif çubuk", title: "Negatif çubuk", detail: ["Elektronları K’den L’ye iter."] },
      { label: "Pozitif çubuk", title: "Pozitif çubuk", detail: ["Elektronları L’den K’ye çeker."] },
    ],
    draw: (_value, stage, sign) => draw(sign === 1 ? 1 : -1, stage, true),
  },
  [twoSphereInductionExampleTitle]: {
    caption: "Çubuk önce uzaklaşır. Daha sonra ayrılan iki kürede net yük sıfır kalır.",
    alt: "Yalıtkan ayaktaki K ve L küreleri ayrı çizilmiş; iki kürenin altında da sıfır birim yazıyor.",
    draw: () => draw(-1, 3),
  },
} satisfies Record<string, FigureDef>;
