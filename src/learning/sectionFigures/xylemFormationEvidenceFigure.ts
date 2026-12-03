import { A, C, L, R, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const stages = [
  { label: "Canlı öncüller", readout: "Öncül hücrelerde çekirdek ve canlı içerik vardır. Bir hücrenin uç çeperi sonraki hücreye komşudur." },
  { label: "Yan çeper güçlenir", readout: "Yan duvarda ligninli ikincil çeper oluşur. Farklılaşma sırasında canlı içerik yitirilir ve boş lümen açılır." },
  { label: "Uç açıklıkları oluşur", readout: "Açıklıklar trake elemanlarının lümenlerini birleştirir. Yan çeperler kalır. Su bu örnekte kökten sürgüne doğru ilerler." },
] as const;

const top = 27;
const cellHeight = 86;
const boundaries = [top, top + cellHeight, top + 2 * cellHeight, top + 3 * cellHeight];

export const xylemFormationEvidenceFigure = mk({
  caption: "Bir trake damarında canlı öncülden açık su yoluna geçişi izle. Hücre ve çeper oranları şematiktir.",
  alt: "Üst üste üç hücre vardır. İlk aşamada çekirdekler ve uç çeperler görülür. Son aşamada uç açıklıkları lümenleri birleştirir ve kalın yan duvarlar durur.",
  h: 311,
  steps: stages.map(({ label }) => label),
  draw: (_value, step) => {
    const reinforced = step > 0;
    const open = step === 2;
    const left = 82;
    const right = 211;
    const middle = (left + right) / 2;
    const bottom = boundaries[3];
    const els: El[] = [
      R(left - 7, top, left + 4, bottom, { tone: "c", fill: "c", bold: reinforced }),
      R(right - 4, top, right + 7, bottom, { tone: "c", fill: "c", bold: reinforced }),
    ];
    if (reinforced) {
      els.push(R(left + 4, top, left + 13, bottom, { tone: "a", fill: "a" }), R(right - 13, top, right - 4, bottom, { tone: "a", fill: "a" }));
      els.push(...lead(right - 8, 58, 299, 50, "Ligninli yan çeper", "a", step === 1));
    }
    for (const y of boundaries) {
      if (open) {
        els.push(L(left, y, middle - 31, y, { tone: "b", bold: true }), L(middle + 31, y, right, y, { tone: "b", bold: true }));
      } else {
        els.push(L(left, y, right, y, { tone: "b", bold: true }));
      }
    }
    if (!reinforced) {
      for (const y of boundaries.slice(0, 3)) els.push(C(middle, y + cellHeight / 2, 11, { tone: "b", fill: "b" }));
      els.push(...lead(middle, 70, 299, 53, "Çekirdek", "b", true), ...lead(right, boundaries[1], 299, 125, "Uç çeper", "b"));
    } else {
      els.push(...lead(middle + 14, 241, 299, 248, "Lümen", "c"));
    }
    if (open) {
      els.push(A(middle - 10, 302, middle - 10, 10, "c", { bold: true }));
      els.push(...lead(middle + 31, boundaries[1], 299, 132, "Uç açıklığı", "b", true), T(301, 194, "Su yolu", "e", { tone: "c", bold: true }));
    }
    return { els, readout: [stages[step].readout] };
  },
});
