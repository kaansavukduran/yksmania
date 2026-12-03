import { massSystems } from "../mebiConservationBoundary";
import { seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const mebiConservationBoundaryFigure: FigureDef = {
  caption: "Kabın çizgisi, kütlesi hesaplanan bölgeyi gösterir. Giren ve çıkan kütleyi takip et.",
  alt: "Kapalı kapta alışveriş sıfırdır. Açık kapta giriş ve çıkış okları kütleleriyle etiketlenir. Her durumda içeride kalan miktar yazılıdır.",
  steps: massSystems.map(({ label }) => label),
  draw: (_value, step) => {
    const { initial, enters, leaves, finalLabel, info, equation } = massSystems[step];
    const remaining = initial + enters - leaves;
    const els: El[] = [
      seg(v(2, 2.15), v(2, 0.45), { tone: "a" }),
      seg(v(2, 0.45), v(6, 0.45), { tone: "a" }),
      seg(v(6, 0.45), v(6, 2.15), { tone: "a" }),
      txt(v(4, 1.57), `İlk ${initial} g`, "c", { small: true }),
      txt(v(4, 0.98), `${finalLabel}: ${remaining} g`, "c", { small: true, bold: true }),
      txt(v(4, 0.03), equation, "s", { small: true }),
      ...pad(-0.55, 3.5, 8.55, -0.7),
    ];
    if (step === 0) {
      els.push(seg(v(2, 2.15), v(6, 2.15), { tone: "a" }), txt(v(4, 2.62), "Kapalı sınır", "c", { small: true, bold: true }));
    } else {
      els.push(vec(v(1.05, 2.77), v(2.85, 2.25), { tone: "b" }), txt(v(1, 3.03), `Giren ${enters} g`, "c", { small: true }));
      if (leaves) els.push(vec(v(5.11, 2.25), v(6.95, 2.77), { tone: "warn" }));
      els.push(txt(v(7.02, 3.03), `Çıkan ${leaves} g`, "c", { small: true }));
    }
    return { els, readout: [`${initial} + ${enters} − ${leaves} = ${remaining} g.`, info] };
  },
};
