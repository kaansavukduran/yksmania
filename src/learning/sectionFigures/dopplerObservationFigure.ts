import { dopplerMotions, dopplerObservation } from "../dopplerObservation";
import { A, C, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const dopplerObservationFigure = mk({
  h: 224,
  caption: "Durgun havada solda zil, sağda gözlemci. Kimin hareket ettiğini ve yönünü seç. Çizgiler havadaki cephelerin bir andaki konumunu gösterir.",
  alt: "Solda ses kaynağı, sağda gözlemci. Aralarında dalga tepelerini gösteren dikey çizgiler. Ok yalnız hareket eden kişinin veya kaynağın üzerinde. Kaynak hareket edince çizgilerin aralığı, gözlemci hareket edince karşılaşma sıklığı değişir.",
  steps: dopplerMotions.map(({ label }) => label),
  param: { label: "Hareket düzeyi", min: 0, max: 2, step: 1, init: 1 },
  draw: (level, step) => {
    const motion = dopplerMotions[step] ?? dopplerMotions[0];
    const result = dopplerObservation(motion, level);
    const restWavelength = result.soundSpeed / result.sourceFrequency;
    const gap = 112 * result.forwardWavelength;
    const person = motion.sourceMoving ? 67 : 464;
    const els: El[] = [
      L(68, 110, 464, 110, { tone: "muted" }),
      C(67, 110, 16, { tone: "warn", fill: "warn" }),
      C(464, 110, 16, { tone: "b", fill: "b" }),
      T(67, 159, "Kaynak", "c", { bold: true }),
      T(464, 159, "Gözlemci", "c", { bold: true }),
      T(265, 190, "Havadaki dalga cepheleri", "c"),
    ];
    for (let x = 67 + gap; x < 435; x += gap) {
      els.push(L(x, 75, x, 146, { tone: "a", bold: true }));
    }
    if (level > 0) els.push(A(person, 55, person + motion.direction * 42, 55, "warn", { bold: true }));
    const spacing = result.forwardWavelength === restWavelength ? "Cephe aralığı aynı."
      : result.forwardWavelength < restWavelength ? "Gözlemci tarafında cepheler sıklaşır." : "Gözlemci tarafında cepheler seyrekleşir.";
    const heard = result.receivedFrequency === result.sourceFrequency ? "Duyulan sesin perdesi aynı."
      : result.receivedFrequency > result.sourceFrequency ? "Gözlemci daha sık cepheyle karşılaşır. Ses tizleşir."
        : "Gözlemci daha seyrek cepheyle karşılaşır. Ses kalınlaşır.";
    return { els, readout: [spacing, heard, "Zil aynı frekansta titreşir."] };
  },
});
