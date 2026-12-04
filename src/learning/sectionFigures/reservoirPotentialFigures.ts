import { formatReservoirValue, reservoirAnalogyTitle, reservoirExampleTitle, reservoirLevels, reservoirModes } from "../reservoirPotentialAnalogy";
import { circle, poly, txt, v, vec, type FigureDef } from "./figureKit";

function tank(center: number, name: string, height: number) {
  return [
    poly([v(center - .87, 0), v(center + .87, 0), v(center + .87, height * .31), v(center - .87, height * .31)], { tone: "b" as const, fill: "b" as const }),
    poly([v(center - .91, 2.97), v(center - .91, 0), v(center + .91, 0), v(center + .91, 2.97)], { tone: "ink" as const, open: true }),
    txt(v(center, 3.78), `${name} ${formatReservoirValue(height)}`, "c", { small: true, bold: true }),
  ];
}

function draw(seconds: number, mode: number, selectable = false) {
  const { left, right, difference, flow, pump } = reservoirLevels(seconds, mode);
  return {
    els: [
      ...(selectable ? reservoirModes.map((label, pick) =>
        txt(v((pick - 1) * 2.7, 4.64), label, "c", { small: true, bold: pick === mode, pick })
      ) : []),
      ...tank(-1.87, "X", left),
      ...tank(1.87, "Y", right),
      poly([v(-1.87, 0), v(-1.87, -.76), v(1.87, -.76), v(1.87, 0)], { open: true, tone: "ink" }),
      circle(v(0, -.76), .21, { tone: "ink", fill: mode === 0 ? "warn" : "b" }),
      ...(flow > .05 ? [vec(v(.48, -.76), v(1.10, -.76), { tone: "b" as const, bold: true })] : []),
      ...(pump ? [
        poly([v(2.77, .35), v(3.04, .35), v(3.04, -1.53), v(-3.04, -1.53), v(-3.04, 2.67), v(-2.70, 2.67)], { open: true, tone: "a" as const }),
        vec(v(1.25, -1.53), v(.62, -1.53), { tone: "a" as const, bold: true }),
      ] : []),
      txt(v(0, pump ? -2.07 : -1.30), pump ? "Dönüş pompası" : reservoirModes[mode], "c", { small: true, bold: true }),
    ],
    readout: [
      `X seviyesi ${formatReservoirValue(left)}, Y seviyesi ${formatReservoirValue(right)}. Fark ${formatReservoirValue(difference)} birim.`,
      mode === 0 ? "Vana kapalı. Su akışı yok." : pump ? "Pompa suyu Y’den X’e getirir. Borudaki akış aynı farkla sürer." : "Su X’ten Y’ye geçer. Fark azaldıkça akış da azalır.",
    ],
  };
}

export const reservoirPotentialFigures = {
  [reservoirAnalogyTitle]: {
    caption: "Vana ve pompa durumunu seç. Süreyi değiştirince X ve Y su seviyelerini karşılaştır.",
    alt: "Eş tabanlı X ve Y su tankları, altta bir vana ve isteğe bağlı geri dönüş pompası. Oklar suyun yolunu, sayılar seviyeleri gösterir.",
    param: { label: "Geçen süre", unit: " s", min: 0, max: 10, init: 0, step: 1, once: true },
    picks: reservoirModes.map((label, index) => ({
      label, title: label, detail: [[
        "Su yolu kapalıdır.",
        "Yükseklik farkı azalır.",
        "İki yöndeki debi dengelenir.",
      ][index]],
    })),
    draw: (seconds, _step, pick) => draw(seconds, Math.max(0, pick ?? 0), true),
  },
  [reservoirExampleTitle]: {
    caption: "Vana açık, pompa kapalı. Eş tabanlı iki tankta seviyeler 5 birime yaklaşır.",
    alt: "Açık vanayla birleşen iki tank. On saniye sonra X yaklaşık 5,02 ve Y yaklaşık 4,98 birim seviyede.",
    draw: () => draw(10, 1),
  },
} satisfies Record<string, FigureDef>;
