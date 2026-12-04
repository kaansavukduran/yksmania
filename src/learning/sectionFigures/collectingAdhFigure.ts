import { nephron019 } from "../forge019Biology";
import type { El } from "./figureKit";
import { A, B, R, T, mk } from "./biologyFigures060Kit";

export const collectingAdhFigure = mk({
  caption: "Nitel modelde ADH etkisini değiştir ve toplama kanalındaki suyun yönünü izle.",
  alt: "Ortada dikey toplama kanalı, sağda çevre doku. ADH etkisi arttığında toplama kanalından çevre dokuya giden su okları belirginleşiyor.",
  h: 424,
  steps: ["Düşük ADH etkisi", "Daha yüksek ADH etkisi"],
  draw: (_value, step) => {
    const { waterPermeable } = nephron019("collecting", step === 1, 0, 100, 0);
    const els: El[] = [
      ...B(170, 44, "Toplama kanalı", { w: 237, h: 51, tone: "b", fill: "b", bold: true }),
      ...B(421, 44, "Çevre doku", { w: 182, h: 51, tone: "c", fill: "c", bold: true }),
      R(94, 92, 246, 349, { tone: "b", fill: "b", bold: true }),
      A(170, 114, 170, 367, "b", { bold: true }),
      T(170, 398, "Tüp sıvısı ilerler", "c", { tone: "b", bold: true }),
    ];
    const tone = waterPermeable ? "a" : "muted";
    for (const y of [155, 223, 291]) {
      els.push(A(206, y, 411, y, tone, { bold: waterPermeable, dash: !waterPermeable }));
    }
    els.push(T(323, 124, "H₂O", "c", { tone, bold: true }));
    els.push(T(390, 367, waterPermeable ? "Su geçişi artabilir" : "Su geçişi daha az", "c", { tone, bold: true }));
    return {
      els,
      readout: [waterPermeable
        ? "ADH su geçirgenliğini artırır. Medulla çevresi daha yoğunsa daha fazla su tüpten çevre dokuya ve sonra kana geçebilir."
        : "ADH etkisi düşükken su geçirgenliği daha azdır. Tüpte daha fazla su kalabilir ve çıkan idrar daha seyreltik olabilir."],
    };
  },
});
