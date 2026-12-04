import { fmt, type El } from "./figureKit";
import { A, B, T, mk } from "./biologyFigures060Kit";

const bloodFlow = 1600;
const filtrate = 180;

export const dailyRenalBalanceFigure = mk({
  caption: "Kaynağın yaklaşık günlük örneği. İlk adım kan akışını ve süzüntüyü ayırır. İkinci adımda idrar hacmi değiştikçe su bilançosu yeniden hesaplanır.",
  alt: "İlk görünümde 1.600 litre kan akışı ve 180 litre ilk süzüntü ayrı kutularda. İkinci görünümde 180 litre ilk süzüntü iki kola ayrılıyor. Solda geri alınan su, sağda çıkan idrar.",
  h: 384,
  steps: ["Kan akışı ve süzüntü", "Geri alınan su ve idrar"],
  param: { label: "Günlük idrar örneği", min: 0.5, max: 3, step: 0.1, init: 1.5, unit: " L/gün" },
  draw: (urine, step) => {
    const reabsorbed = filtrate - urine;
    const els: El[] = [];
    if (step === 0) {
      els.push(
        ...B(266, 92, `Kan akışı\n${fmt(bloodFlow)} L/gün`, { w: 326, h: 83, tone: "b", fill: "b", bold: true }),
        A(266, 138, 266, 212, "a", { bold: true }),
        ...B(266, 269, `İlk süzüntü\n${fmt(filtrate)} L/gün`, { w: 326, h: 83, tone: "c", fill: "c", bold: true }),
      );
    } else {
      els.push(
        ...B(266, 85, `İlk süzüntü\n${fmt(filtrate)} L/gün`, { w: 310, h: 82, tone: "c", fill: "c", bold: true }),
        A(235, 130, 133, 215, "b", { bold: true }),
        A(297, 130, 400, 215, "warn", { bold: true }),
        ...B(135, 274, `Geri alınan su\n${fmt(reabsorbed, 1)} L/gün`, { w: 222, h: 88, tone: "b", fill: "b", bold: true }),
        ...B(397, 274, `İdrar\n${fmt(urine, 1)} L/gün`, { w: 210, h: 88, tone: "warn", fill: "warn", bold: true }),
        T(265, 349, `${fmt(filtrate)} − ${fmt(urine, 1)} = ${fmt(reabsorbed, 1)} L/gün`, "c", { bold: true }),
      );
    }
    return { els, readout: [step === 0
      ? "Kan böbrekten aynı gün birçok kez geçer. İlk süzüntü hacmi böbrekten geçen kan hacminden farklıdır."
      : `Bu su bilançosunda ilk 180 litrenin ${fmt(urine, 1)} litresi çıkar, ${fmt(reabsorbed, 1)} litresi geri alınır. Günlük miktarlar kişiye ve koşullara göre değişir.`] };
  },
});
