import { ang, dim, fmt, poly, pt, right, rot, seg, ticks, v, type FigureDef } from "./sectionFigures/figureKit";

export const turbineTitle = "Üç deltoid birleşince oluşan açıyı ölç";

const shortSide = 6;
const halfWidthSquared = shortSide ** 2 * 3 / 4;
const halfWidth = Math.sqrt(halfWidthSquared);
const jointToMiddle = shortSide / 2;

export function turbineGeometry(longSide: number) {
  const middleToTip = Math.sqrt(longSide ** 2 - halfWidthSquared);
  const diagonal = jointToMiddle + middleToTip;
  const joint = v(0, 0);
  const middle = v(0, jointToMiddle);
  const left = v(-halfWidth, jointToMiddle);
  const rightEdge = v(halfWidth, jointToMiddle);
  const tip = v(0, diagonal);
  const wing = [joint, left, tip, rightEdge];
  return {
    joint, middle, left, rightEdge, tip, wing, middleToTip, diagonal,
    wings: [0, 120, 240].map((angle) => wing.map((point) => rot(point, angle))),
  };
}

export const turbineFigure: FigureDef = {
  caption: "Üç özdeş kanadın ortak köşesini bul. Bir kanadı ayır ve simetri köşegenini iki dik üçgenle hesapla.",
  alt: "İlk adımda üç özdeş deltoid kısa kenarlarını paylaşır ve O’da birleşir. Sonraki adımlar bir kanadın açılarını, eş iki yarısını ve köşegen parçalarını gösterir.",
  param: { label: "Uzun kenar", min: 12, max: 16, step: 1, init: 14, unit: " birim" },
  steps: ["Üç kanadı birleştir", "Bir kanada odaklan", "Simetri çizgisini çiz", "Köşegeni hesapla"],
  draw: (longSide, step) => {
    const g = turbineGeometry(longSide);
    const { joint, middle, left, rightEdge, tip, wing, wings, middleToTip, diagonal } = g;
    if (step === 0) {
      return {
        els: [
          ...wings.map((points, index) => poly(points, { fill: index === 0 ? "a" : "muted", tone: index === 0 ? "a" : "muted" })),
          pt(joint, "O", "sw", "ink"),
        ],
        readout: [
          "Her kanadın O’ya gelen iki kısa kenarı 6 birimdir. Yan yana duran kanatlar bu kenarları paylaşır.",
          "Üç özdeş açı birlikte bir tam tur oluşturur. Tek kanadın açısını düşün.",
        ],
      };
    }
    const els = [
      poly(wing, { fill: "a" }),
      pt(joint, "O", "s", "ink"),
      ticks(joint, left, 1, "b"),
      ticks(joint, rightEdge, 1, "b"),
      ticks(left, tip, 2, "a"),
      ticks(rightEdge, tip, 2, "a"),
      dim(joint, left, "6", rightEdge, "b"),
      dim(left, tip, String(longSide), rightEdge, "a"),
    ];
    if (step === 1) {
      return {
        els: [...els, ang(joint, rightEdge, left, "120°", { tone: "b", r: 39 })],
        readout: ["O çevresindeki tam tur 360°. Üç eş açıdan her biri 360° ÷ 3 = 120°."],
      };
    }
    els.push(
      seg(joint, tip, { tone: "b", dash: true }),
      seg(left, rightEdge, { tone: "c", thin: true }),
      right(middle, joint, rightEdge, "c"),
      ang(joint, rightEdge, tip, "60°", { tone: "b", r: 38 }),
      dim(middle, rightEdge, "3√3", tip, "c"),
    );
    if (step === 2) {
      return {
        els,
        readout: [
          "Simetri çizgisi açıyı 60° ve 60° olarak ikiye böler.",
          "6 birimlik hipotenüste O’dan dikme ayağına uzaklık 6 · cos 60° = 3. Diğer dik kenar √(6² − 3²) = 3√3.",
        ],
      };
    }
    const topPart = Number.isInteger(middleToTip) ? String(middleToTip) : `√${longSide ** 2 - halfWidthSquared}`;
    const result = Number.isInteger(diagonal) ? String(diagonal) : `3 + ${topPart}`;
    return {
      els: [...els, dim(joint, middle, "3", left, "b"), dim(middle, tip, topPart, left, "b")],
      readout: [
        `Uzun kenar ${longSide}. Orta noktadan uca uzaklık √(${longSide}² − 27) = ${topPart}.`,
        `Uzun köşegen ${result} birim${Number.isInteger(diagonal) ? "." : `, yaklaşık ${fmt(diagonal, 2)}.`}`,
      ],
    };
  },
};

export const turbineSupplement = {
  title: turbineTitle,
  figureTitle: turbineTitle,
  appendSection: true as const,
  paragraphs: [
    "2026 TYT Temel Matematik 36’nın iki çizimindeki kısa kenarlar 6, uzun kenarlar 14 birimdir. Aynı iki kısa kenar ve aradaki eş açı kanatların O’daki parçalarını eş yapar. İkinci bir yol, deltoidin ortak köşegeni ve iki eş kenar çiftiyle KKK kullanmaktır.",
    "Köşegen bir kanadın simetri doğrusudur. 120°’yi ikiye bölünce O’ya komşu dik parça 3 birim olur. Uzun kenarı kullanan diğer dik üçgenin bir kenarı 3√3’tür. İki düşey parçayı topladığında aranan uzunluk çıkar.",
  ],
  summary: "Üç ortak köşe açısı 360°’yi doldurur. Bir kanatta 120° yarıya bölünür. Uzun köşegenin iki parçası 3 ve 13 birim, toplamı 16 birimdir.",
};
