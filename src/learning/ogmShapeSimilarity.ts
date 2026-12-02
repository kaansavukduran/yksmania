import { ang, circle, dim, fmt, poly, pt, ray, seg, ticks, v, type FigureDef } from "./sectionFigures/figureKit";

export const equalMeasuresTitle = "Doğru parçasında ve açıda eşliği gör";
export const shapeSimilarityTitle = "Eşkenar üçgenleri ve çemberleri ölçekle";

const firstStart = v(0, 0), firstEnd = v(4, 0), otherStart = v(7, 0), otherEnd = v(11, 0);

export const equalMeasuresFigure: FigureDef = {
  caption: "İlk adımda iki doğru parçasının boyunu, sonra iki açının açıklığını karşılaştır.",
  alt: "İlk adımda aynı işaretli iki yatay doğru parçası. İkinci adımda kolları farklı uzunluklarda çizilen iki 45 derecelik açı.",
  steps: ["Eş parçalar", "Eş açılar"],
  draw: (_, step) => {
    if (step === 0) return {
      els: [seg(firstStart, firstEnd, { tone: "a", bold: true }), seg(otherStart, otherEnd, { tone: "b", bold: true }),
        ticks(firstStart, firstEnd), ticks(otherStart, otherEnd), dim(firstStart, firstEnd, "4"), dim(otherStart, otherEnd, "4"),
        pt(firstStart, "A", "sw"), pt(firstEnd, "B", "se"), pt(otherStart, "C", "sw"), pt(otherEnd, "D", "se")],
      readout: ["AB = CD = 4 birim. Eş çizgiler, iki parçanın aynı uzunlukta olduğunu bildirir."],
    };
    const O = v(0, 0), K = v(3, 3), L = v(5, 0);
    const P = v(7, 0), Q = v(9.4, 2.4), R = v(10.7, 0);
    return {
      els: [ray(O, K, { ext: 0.5 }), ray(O, L, { ext: 0.5 }), ray(P, Q, { ext: 0.5 }), ray(P, R, { ext: 0.5 }),
        ang(O, L, K, "45°", { tone: "a" }), ang(P, R, Q, "45°", { tone: "b" }), pt(O, "O", "sw"), pt(P, "P", "sw")],
      readout: ["İki açı da 45°. Eşliği ölçen değer kollar arasındaki açıklıktır. Işınlar modelde farklı yerlerde kesildiği için görünen kol boyları farklıdır."],
    };
  },
};

const baseSide = 4;
const baseRadius = 2;

export const shapeSimilarityFigure: FigureDef = {
  caption: "Eşkenar üçgende bütün kenarları aynı oranda büyüt. İkinci adımda aynı ölçeği çemberin yarıçapına uygula.",
  alt: "Soldaki şekil sabit. Sağdaki üçgenin kenarı veya sağdaki çemberin yarıçapı seçilen ölçekle değişir.",
  param: { label: "Sağ / sol ölçek", min: 1, max: 2, step: 0.25, init: 1.5 },
  steps: ["Eşkenar üçgenler", "Çemberler"],
  draw: (scale, step) => {
    const ratio = fmt(scale, 2);
    const conclusion = scale === 1 ? "Ölçek 1. İki şekil eş ve benzerdir." : `Ölçek ${ratio}. İki şekil benzerdir.`;
    if (step === 0) {
      const A = v(0, 0), B = v(baseSide, 0), C = v(baseSide / 2, baseSide * Math.sqrt(3) / 2);
      const D = v(6, 0), E = v(6 + baseSide * scale, 0), F = v(6 + baseSide * scale / 2, baseSide * scale * Math.sqrt(3) / 2);
      return {
        els: [poly([A, B, C], { fill: "a" }), poly([D, E, F], { fill: "b", tone: "b" }),
          ticks(A, B), ticks(B, C), ticks(C, A), ticks(D, E), ticks(E, F), ticks(F, D),
          dim(A, B, "4", C), dim(D, E, fmt(baseSide * scale, 2), F, "b"),
          ang(A, B, C, "60°"), ang(D, E, F, "60°", { tone: "b" })],
        readout: [`Her üçgende üç açı da 60°. Kenarlar: 4 → ${fmt(baseSide * scale, 2)} birim.`, conclusion],
      };
    }
    const left = v(2, 4), rightCenter = v(9, 4);
    const leftEdge = v(left[0] + baseRadius, left[1]);
    const rightEdge = v(rightCenter[0] + baseRadius * scale, rightCenter[1]);
    return {
      els: [circle(left, baseRadius, { tone: "a", fill: "a" }), circle(rightCenter, baseRadius * scale, { tone: "b", fill: "b" }),
        seg(left, leftEdge), seg(rightCenter, rightEdge, { tone: "b" }), pt(left), pt(rightCenter),
        dim(left, leftEdge, "2", v(left[0], left[1] - 2)),
        dim(rightCenter, rightEdge, fmt(baseRadius * scale, 2), v(rightCenter[0], rightCenter[1] - 2), "b")],
      readout: [`Merkezden çizgiye uzaklık: 2 → ${fmt(baseRadius * scale, 2)} birim. Merkezi sabit tutup bütün uzaklıkları ${ratio} katına çıkarınca bir çember elde edersin.`, conclusion],
    };
  },
};

export const ogmShapeSimilaritySupplements = [
  {
    title: equalMeasuresTitle, figureTitle: equalMeasuresTitle, appendSection: true as const,
    paragraphs: ["Doğru parçalarını uzunluklarıyla, açıları derece ölçüleriyle karşılaştır. Eş işaretleri, çizimin yönü veya görünümü değişse bile hangi iki ölçünün aynı olduğunu belirtir."],
    summary: "Eş doğru parçalarının uzunlukları aynı. Eş açıların derece ölçüsü aynı.",
  },
  {
    title: shapeSimilarityTitle, figureTitle: shapeSimilarityTitle, appendSection: true as const,
    paragraphs: ["Bütün eşkenar üçgenlerin açıları 60°. Bir kenarın oranı bütün diğer kenarlarda da aynıdır. Çemberlerde yarıçap oranı, merkezden çevredeki tüm noktaların uzaklığını aynı çarpanla değiştirir."],
    summary: "İki eşkenar üçgen ve iki çember kendi türleri içinde benzerdir. Kenarlar veya yarıçaplar aynıysa ölçek 1 olur ve eşlik de vardır.",
  },
];
