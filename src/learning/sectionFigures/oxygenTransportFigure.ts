import type { El } from "./figureKit";
import { A, B, C, R, T, mk } from "./biologyFigures060Kit";

const route = [
  { label: "Akciğerde yüklenme", detail: "Alveol havasındaki O₂, kılcal kanın plazmasına geçer. Büyük bölümü alyuvarlarda hemoglobine bağlanır. Bir bölümü plazmada çözünmüş kalır." },
  { label: "Sol kalpten dokulara", detail: "Kan akciğer toplardamarlarıyla sol kulakçığa gelir. Sol karıncık kanı aorta gönderir. Atardamar dalları dokuların kılcallarına ulaşır." },
  { label: "Dokuda bırakılma", detail: "Doku çevresinde oksijenin kısmi basıncı daha düşük olabilir. Hemoglobinden ayrılan O₂ plazma ve doku sıvısından geçerek hücrelere ulaşır." },
];

export const oxygenTransportFigure = mk({
  caption: "Akciğer, sol kalp ve doku kılcalı arasındaki oksijen yolunu gösteren nitel model.",
  alt: "Akciğer görünümünde oksijen alveolden plazmaya ve alyuvara gider. Ortada sol kalp ve aort yolu vardır. Doku görünümünde oksijen alyuvardan dışarı, doku hücresine doğru ilerler.",
  h: 332,
  steps: route.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 1) {
      for (const [index, label] of ["Akciğer toplardamarı", "Sol kulakçık", "Sol karıncık", "Aort ve doku damarı"].entries()) {
        const y = 46 + 79 * index;
        els.push(...B(266, y, label, { w: 310, h: 52, tone: "b", fill: "b", bold: true }));
        if (index < 3) els.push(A(266, y + 28, 266, y + 49, "a", { bold: true }));
      }
    } else {
      const lung = step === 0;
      els.push(
        R(186, 92, 354, 233, { tone: "b", fill: "b", bold: true }),
        C(270, 163, 43, { tone: "warn", fill: "warn", bold: true }),
        T(270, 166, "Hb", "c", { tone: "warn", bold: true }),
        T(268, 60, "Kılcal kan", "c", { tone: "b", bold: true }),
        T(268, 267, "Plazma ve alyuvar", "c", { tone: "b", bold: true }),
      );
      if (lung) {
        els.push(C(82, 164, 38, { tone: "c", fill: "c", bold: true }), T(82, 166, "Alveol", "c", { tone: "c", bold: true }));
        els.push(A(126, 163, 221, 163, "a", { bold: true }), T(165, 132, "O₂", "c", { tone: "a", bold: true }));
      } else {
        els.push(C(455, 164, 37, { tone: "c", fill: "c", bold: true }), T(455, 228, "Doku hücresi", "c", { tone: "c", bold: true }));
        els.push(A(313, 163, 410, 163, "a", { bold: true }), T(382, 132, "O₂", "c", { tone: "a", bold: true }));
      }
    }
    return { els, readout: [route[step].detail] };
  },
});
