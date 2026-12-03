import { ellipseFromFocusHeight, focusChoices } from "../historicalEllipse";
import { fmt, poly, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const historicalEllipseFigure: FigureDef = {
  caption: "K’yı sağ odağın üzerinde yükselt. İki odak uzaklığının toplamı değiştikçe elipsin uzun eksenini karşılaştır.",
  alt: "Yatay eksen üzerinde E ve F odakları. K, sağ odağın üzerinde bir nokta. E ve F’den K’ya giden çizgilerin toplam uzunluğu yatay elips ekseninin uzunluğudur. Odaklar birleştiğinde elips çembere dönüşür.",
  param: { label: "K’nın yüksekliği", min: 2, max: 5, step: 0.5, init: 3, plain: true },
  picks: focusChoices.map(focus => ({
    label: `Odak uzaklığı ${focus}`,
    title: `Merkezden odağa ${focus} birim`,
    detail: [focus === 0
      ? "Odaklar merkezde birleşir. Yarı eksenler eşittir."
      : `İki odak arasındaki uzaklık ${2 * focus} birimdir. K ile öteki odak arasındaki eğik uzaklık bu aralıkla değişir.`],
  })),
  draw: (height, _step, pick = -1) => {
    const focus = focusChoices[pick < 0 ? 1 : pick];
    const { a, b, near, far } = ellipseFromFocusHeight(focus, height);
    const e = v(-focus, 0);
    const f = v(focus, 0);
    const k = v(focus, height);
    const outline = Array.from({ length: 100 }, (_, index) => {
      const angle = index * Math.PI / 50;
      return v(a * Math.cos(angle), b * Math.sin(angle));
    });
    const els: El[] = [
      vec(v(-7.3, 0), v(7.3, 0), { tone: "muted" }),
      vec(v(0, -5.3), v(0, 5.7), { tone: "muted" }),
      poly(outline, { tone: "ink", fill: "b", smooth: true, bold: true }),
      seg(e, k, { tone: "b", bold: true }), seg(f, k, { tone: "c", bold: true }),
      pt(k, "K", "ne"), pt(v(a, 0), "A", "se"),
      txt(v(-7.6, -5.7), " ", "c"), txt(v(7.6, 6.0), " ", "c"),
      ...focusChoices.map((candidate, index) => txt(v((index - 1) * 5, -6.25), `c = ${candidate}`, "c", { pick: index })),
    ];
    if (focus === 0) els.push(pt(f, "E = F", "sw"));
    else els.push(pt(e, "E", "sw"), pt(f, "F", "se"));
    return { els, readout: [
      `|KE| ≈ ${fmt(far, 2)}, |KF| = ${fmt(near, 2)}. Uzun eksen 2a ≈ ${fmt(near + far, 2)}.`,
      `Yarı uzun eksen a ≈ ${fmt(a, 2)}, yarı kısa eksen b ≈ ${fmt(b, 2)}.`,
    ] };
  },
};
