import { projectedSpaceLengths, projectionSide } from "../historicalSpaceProjection";
import { fmt, poly, pt, right, seg, txt, v, type El, type FigureDef } from "./figureKit";
import { proj } from "./solidKit";

export const spaceProjectionFigure: FigureDef = {
  caption: "P’nin düzleme yüksekliğini değiştir. Düzlemdeki eş izdüşümleri ve ortak dik kenarla kurulan iki üçgeni ayrı gör.",
  alt: "Düzlemde O, A ve B eşkenar üçgen oluşturur. P, O’nun doğrudan üzerindedir. PO düzleme diktir. İki eğik uzaklık PA ve PB aynı uzunluktadır. İkinci adım iki açılmış dik üçgeni gösterir.",
  param: { label: "Düzleme yükseklik", min: 2, max: 8, step: 1, init: 6, unit: " birim", plain: true },
  steps: ["Uzay görünümü", "Dik üçgenleri aç"],
  draw: (height, step) => {
    const { length, product } = projectedSpaceLengths(height);
    const side = projectionSide;
    const scale = 0.65;
    const els: El[] = [];
    if (step === 0) {
      const place = (x: number, y: number, z: number) => proj([scale * x, scale * y, scale * z]);
      const o = place(0, 0, 0);
      const a = place(side, 0, 0);
      const b = place(side / 2, 0, side * Math.sqrt(3) / 2);
      const p = place(0, height, 0);
      els.push(poly([place(-1, 0, -0.8), place(4, 0, -0.8), place(4, 0, 3.25), place(-1, 0, 3.25)], { tone: "muted", fill: "muted" }));
      els.push(poly([o, a, b], { tone: "b", fill: "b", bold: true }));
      els.push(seg(p, o, { tone: "ink", dash: true }), seg(p, a, { tone: "a", bold: true }), seg(p, b, { tone: "c", bold: true }));
      els.push(pt(o, "O", "sw"), pt(a, "A", "se"), pt(b, "B", "nw"), pt(p, "P", "ne"));
      els.push(txt(v(-2.3, 5.5), " ", "c"), txt(v(5.0, -2.4), " ", "c"));
    } else {
      for (const [offset, vertex, tone] of [[0, "A", "a"], [4.1, "B", "c"]] as const) {
        const o = v(offset, 0);
        const p = v(offset, height * scale);
        const endpoint = v(offset + side * scale, 0);
        els.push(poly([o, endpoint, p], { tone, fill: tone, bold: true }), right(o, p, endpoint));
        els.push(pt(p, "P", "nw"), pt(o, "O", "sw"), pt(endpoint, vertex, "se"));
      }
      els.push(txt(v(-1.1, 5.65), " ", "c"), txt(v(7.35, -0.95), " ", "c"));
    }
    return { els, readout: [
      `OA = OB = ${side} birim. PO = ${height} birim.`,
      `PA = PB ≈ ${fmt(length, 2)} birim. |PA| · |PB| = ${product} birim².`,
    ] };
  },
};
