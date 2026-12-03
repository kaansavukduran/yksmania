import { ang, circle, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";
import { nf } from "./physicsFigures058Kit";
import { diskDiameter, fluxProjectionAt, rectangleHeight, rectangleWidth, squareSide } from "../fluxProjectionEvidence";

const colors = ["a", "b", "warn"] as const;
const names = ["K", "L", "M"] as const;
const locations = [-3.1, 0, 3.1] as const;

function surfaceRectangle(x: number, width: number, height: number, tone: Tone): El {
  return poly([v(x - width / 2, -height / 2), v(x + width / 2, -height / 2),
    v(x + width / 2, height / 2), v(x - width / 2, height / 2)], { tone, thin: true });
}

export const fluxProjectionFigure: FigureDef = {
  caption: "K’nın düzleminin alanla yaptığı açıyı değiştir. L ve M alana dik kalır. İkinci adımda alana dik izdüşümleri yan yana gör.",
  alt: "Yandan görünüşte B yataydır ve K’nın eğimi değişir. Önden izdüşümde K daralır, L daire ve M dikdörtgen olarak aynı kalır. Ölçüler ve alanlar metinde verilir.",
  param: { label: "K düzlemi ile B arasındaki açı", min: 0, max: 90, step: 15, init: 30, unit: "°", plain: true },
  steps: ["Yüzeye yandan bak", "Dik izdüşümü karşılaştır"],
  draw: (degrees, step) => {
    const { fraction, square, disk, rectangle } = fluxProjectionAt(degrees);
    const rad = degrees * Math.PI / 180;
    const scale = 0.103;
    const els: El[] = [
      txt(v(-4.3, -1.98), " ", "c"), txt(v(4.3, 2.04), " ", "c"),
      ...names.map((name, i) => txt(v(locations[i], -1.33), name, "c", { tone: colors[i], bold: true })),
    ];
    if (step === 0) {
      const x = locations[0];
      const end = v(x + Math.cos(rad) * 0.86, Math.sin(rad) * 0.86);
      const origin = v(x, 0);
      els.push(
        vec(v(-3.9, 1.56), v(3.9, 1.56), { tone: "c", thin: true }),
        txt(v(0, 1.75), "Manyetik alan B", "c", { tone: "c", small: true }),
        seg(v(x - Math.cos(rad) * 0.86, -Math.sin(rad) * 0.86), end, { tone: "a", bold: true }),
        seg(origin, v(x + 0.95, 0), { tone: "muted", dash: true, thin: true }),
        seg(v(0, -0.86), v(0, 0.86), { tone: "b", bold: true }),
        seg(v(locations[2], -0.86), v(locations[2], 0.86), { tone: "warn", bold: true }),
      );
      if (degrees > 0) els.push(ang(origin, v(x + 1, 0), end, undefined, { tone: "muted", r: 24 }));
      return { els, readout: [
        `K’nın B ile yaptığı düzlem açısı ${degrees}°. B ile normal arasındaki açı ${90 - degrees}°.`,
        "K 16 × 16 cm, L’nin çapı 18 cm, M 8 × 16 cm. L ve M’nin düzlemi B’ye 90° açı yapar.",
      ] };
    }
    els.push(
      fraction < 1e-9
        ? seg(v(locations[0], -squareSide * scale / 2), v(locations[0], squareSide * scale / 2), { tone: "a", thin: true })
        : surfaceRectangle(locations[0], scale * squareSide * fraction, scale * squareSide, "a"),
      circle(v(0, 0), scale * diskDiameter / 2, { tone: "b", thin: true }),
      surfaceRectangle(locations[2], scale * rectangleWidth, scale * rectangleHeight, "warn"),
    );
    return { els, readout: [
      `Dik izdüşüm alanları K: ${nf(square)} cm², L: ${disk} cm², M: ${rectangle} cm². Daire için π ≈ 3 alındı.`,
      square < rectangle - 1e-9 ? "|Φₗ| > |Φₘ| > |Φₖ|."
        : Math.abs(square - rectangle) < 1e-9 ? "|Φₗ| > |Φₖ| = |Φₘ|."
          : square < disk ? "|Φₗ| > |Φₖ| > |Φₘ|." : "|Φₖ| > |Φₗ| > |Φₘ|.",
    ] };
  },
};
