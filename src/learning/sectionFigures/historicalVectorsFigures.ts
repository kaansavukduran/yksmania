import { polygonDotPairs, projectionLength, unitU, unitV } from "../historicalVectors";
import { ang, fmt, len, mul, poly, pt, right, seg, sub, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const projectionLengthFigure: FigureDef = {
  caption: "İkinci dik bileşenin işaretini ve büyüklüğünü değiştir. Kesikli çizgiler vektör ucunu iki doğrultuya indirir.",
  alt: "Başlangıç noktasında kesişen iki dik doğrultu ve bir bileşke vektör. Bileşkenin ucundan her doğrultuya ayrılan kesikli çizgi, izdüşümün hangi yönde kaldığını gösterir.",
  param: { label: "İkinci bileşen", min: -4, max: 4, step: 1, init: 2, plain: true },
  draw: (alongV) => {
    const alongU = 4;
    const result = projectionLength(alongU, alongV);
    const o = v(0, 0);
    const u = mul(unitU, alongU);
    const w = mul(unitV, alongV);
    const combined = v(result.x, result.y);
    const els: El[] = [
      vec(mul(unitU, -2), mul(unitU, 6), { tone: "b", thin: true }),
      vec(mul(unitV, -5), mul(unitV, 5), { tone: "c", thin: true }),
      right(o, unitU, unitV), seg(combined, u, { tone: "c", dash: true }), seg(combined, w, { tone: "b", dash: true }),
      vec(o, combined, { tone: "a", bold: true }),
      txt(mul(unitU, 6), "u", "ne", { tone: "b", bold: true }),
      txt(mul(unitV, 5), "w", "nw", { tone: "c", bold: true }),
      pt(combined, "P", "se", "a"),
      txt(v(-4.5, -4.7), " ", "c"), txt(v(6.5, 6.0), " ", "c"),
    ];
    return { els, readout: [
      `İşaretli bileşenler: u yönünde ${alongU}, w yönünde ${fmt(alongV, 0)}.`,
      `İzdüşüm boyları ${alongU} ve ${Math.abs(alongV)}. Vektör boyu ≈ ${fmt(result.length, 2)}.`,
    ] };
  },
};

export const polygonDotFigure: FigureDef = {
  caption: "Kenar sayısını değiştir. Seçili iki kenar okunu sağda ortak başlangıca taşıyıp küçük açıyı oku.",
  alt: "Solda düzgün çokgenin çevresinde aynı yönde dolaşan kenar okları. Sağda seçili iki okun ortak başlangıçtaki yönleri ve aralarındaki küçük açı gösterilir.",
  param: { label: "Çokgenin kenar sayısı", min: 5, max: 8, step: 1, init: 6, plain: true },
  steps: ["Bir kenar ilerle", "İki kenar ilerle", "Üç kenar ilerle", "Dört kenar ilerle"],
  draw: (sides, step) => {
    const separation = step + 1;
    const result = polygonDotPairs(sides, separation);
    const vertices = Array.from({ length: sides }, (_, index) => {
      const angle = -Math.PI / 2 - Math.PI / sides + 2 * Math.PI * index / sides;
      return v(-2.4 + 2.3 * Math.cos(angle), 2.3 * Math.sin(angle));
    });
    const first = sub(vertices[1], vertices[0]);
    const second = sub(vertices[(separation + 1) % sides], vertices[separation]);
    const center = v(3.2, 0);
    const tip = (from: ReturnType<typeof v>) => v(center[0] + 2.05 * from[0] / len(from), center[1] + 2.05 * from[1] / len(from));
    const a = tip(first);
    const b = tip(second);
    const els: El[] = [poly(vertices, { tone: "muted", fill: "muted", thin: true })];
    vertices.forEach((point, index) => els.push(vec(point, vertices[(index + 1) % sides], { tone: index === 0 ? "b" : index === separation ? "c" : "muted", bold: index === 0 || index === separation })));
    els.push(vec(center, a, { tone: "b", bold: true }), vec(center, b, { tone: "c", bold: true }));
    els.push(ang(center, a, b, `${fmt(result.angle, 1)}°`, { tone: "ink", r: 0.66 }));
    els.push(txt(v(-5.2, -2.8), " ", "c"), txt(v(6.25, 2.8), " ", "c"));
    return { els, readout: [
      `İki yön arasındaki küçük açı ${fmt(result.angle, 1)}°. İç çarpım ${result.sign}.`,
      `${result.total} sırasız çiftin ${result.positive} tanesinde iç çarpım pozitif.`,
    ] };
  },
};
