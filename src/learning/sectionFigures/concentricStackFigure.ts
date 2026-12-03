import { stackSizes, stackWithOneHidden, visibleRadii } from "../concentricStack";
import { circle, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

const stackTones: readonly Tone[] = ["b", "a", "c", "ink", "muted"];

export const concentricStackFigure: FigureDef = {
  caption: "Gizlenen kartı seç. Sağda kartların üstten alta sırasını, solda üstten görülen halkaları karşılaştır.",
  alt: "Solda aynı merkezde üstten görünen dört renkli halka. Sağda aynı kartların üstten alta sırası ve gizli kartın kesikli çizgisi vardır.",
  param: { label: "Gizlenen kartın yarıçapı", min: 2, max: 8, step: 2, init: 4, unit: " cm" },
  steps: ["Bir sonraki geniş kartın altı", "En geniş kartın altı"],
  draw: (hidden, step) => {
    const hiddenIndex = hidden / 2 - 1;
    const coverIndex = step === 0 ? hiddenIndex + 1 : stackSizes.length - 1;
    const cover = stackSizes[coverIndex];
    const order = stackWithOneHidden(hiddenIndex, coverIndex);
    const visible = visibleRadii(order);
    const els: El[] = [txt(v(-3.7, 3.6), "Üstten", "c", { bold: true }), txt(v(3.2, 3.6), "Yandan", "c", { bold: true })];
    [...visible].reverse().forEach(radius => {
      const tone = stackTones[radius / 2 - 1];
      els.push(circle(v(-3.7, 0), 0.265 * radius, { tone, fill: tone, bold: true }));
    });
    order.forEach((radius, index) => {
      const y = 2.15 - index * 1.03;
      const halfWidth = radius * 0.23;
      const tone = stackTones[radius / 2 - 1];
      els.push(seg(v(2.65 - halfWidth, y), v(2.65 + halfWidth, y), { tone, bold: true, dash: radius === hidden }));
      els.push(txt(v(5.5, y), `${radius} cm`, "e", { tone: "ink", bold: radius === hidden }));
    });
    return { els, readout: [
      `Üstten alta ${order.join(" → ")} cm. ${hidden} cm’lik kart, ${cover} cm’lik kartın altında kalır.`,
      `Üstten görülen yarıçaplar ${visible.join(", ")} cm. Gizli kart için ${stackSizes.length - hiddenIndex - 1} farklı üst kart seçilebilir.`,
    ] };
  },
};
