import { chargeFlowModes, chargeThroughSection, chargeThroughSectionExampleTitle, chargeThroughSectionTitle } from "../chargeThroughSection";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(mode: number, seconds: number, selectable = false) {
  const { rightCharge, leftCharge, netRightCharge, current } = chargeThroughSection(mode, seconds);
  return {
    els: [
      poly([v(-2.39, -.99), v(2.39, -.99), v(2.39, .99), v(-2.39, .99)], { fill: "muted", tone: "ink" }),
      seg(v(0, -.99), v(0, .99), { tone: "muted", bold: true, dash: true }),
      txt(v(0, 1.51), "Kesit", "c", { small: true, bold: true }),
      ball(v(1.45, -.37), .31, "b", "−"),
      vec(v(.95, -.37), v(-.92, -.37), { tone: "b", bold: true }),
      ...(mode === 0 ? [] : [
        ball(v(-1.45, .47), .31, "warn", "+"),
        vec(v(-.95, .47), v(.92, .47), { tone: "warn" as const, bold: true }),
      ]),
      vec(v(-1.0, -1.51), v(1.0, -1.51), { tone: "a", bold: true }),
      txt(v(0, -2.02), `Akım sağa · ${current} μA`, "c", { small: true, bold: true }),
      ...(selectable ? chargeFlowModes.map(({ label }, pick) =>
        txt(v(pick === 0 ? -1.55 : 1.55, 2.37), label, "c", { small: true, bold: pick === mode, pick })
      ) : []),
    ],
    readout: [
      `${seconds} saniyede sağa geçen yük ${rightCharge} μC. Sola geçen yük −${-leftCharge} μC.`,
      `Sağ yönlü net geçiş ${netRightCharge} μC. Akım ${current} μA sağa.`,
    ],
  };
}

export const chargeThroughSectionFigures = {
  [chargeThroughSectionTitle]: {
    caption: "Ortamı ya da süreyi değiştir. Önce taşıyıcı oklarını, sonra akım okunu oku.",
    alt: "İletkeni kesen düşey bir kesit. Negatif taşıyıcı sola, çözeltideki pozitif taşıyıcı sağa gider. Konvansiyonel akım sağa.",
    param: { label: "Geçen süre", unit: " s", min: 1, max: 5, init: 2, step: 1 },
    picks: chargeFlowModes.map(mode => ({ label: mode.label, title: mode.label, detail: [`Her saniye sağa ${mode.positiveToRight} μC, sola −${mode.negativeToLeft} μC.`] })),
    draw: (seconds, _step, pick) => draw(pick === 0 ? 0 : 1, seconds, true),
  },
  [chargeThroughSectionExampleTitle]: {
    caption: "İki saniyede iki tür taşıyıcı 10 μC sağ yönlü net geçiş oluşturur.",
    alt: "Pozitif taşıyıcı sağa, negatif sola. İki geçişin akım katkıları sağa. Sonuç 5 μA sağa.",
    draw: () => draw(1, 2),
  },
} satisfies Record<string, FigureDef>;
