import { tsunamiArrivalTitle, tsunamiDrawdownTitle, tsunamiStages, tsunamiTitle } from "../mebiTsunami";
import { A, L, PL, T, mk } from "./biologyFigures060Kit";

type Point = [number, number];
const seabed: Point[] = [[34, 242], [315, 242], [350, 225], [420, 166], [493, 104]];
const raisedBed: Point[] = [[34, 242], [102, 242], [137, 226], [185, 226], [215, 242], ...seabed.slice(1)];
const surfaces: Point[][] = [
  [[34, 166], [105, 166], [132, 150], [190, 150], [226, 166], [420, 166]],
  [[34, 166], [61, 157], [120, 158], [168, 166], [222, 166], [260, 157], [315, 158], [351, 166], [420, 166]],
  [[34, 166], [224, 166], [274, 180], [324, 188], [388, 193]],
  [[34, 166], [249, 166], [299, 154], [339, 132], [385, 132], [452, 139]],
];
const headlines = ["Taban yükselir", "Dalgalar yayılır", "Su çekilebilir", "Su yükselebilir"];

function tsunamiScene(step: number) {
  const index = step >= 0 && step < tsunamiStages.length ? step : 0;
  const bed = index === 0 ? raisedBed : seabed;
  const wetBed = bed.slice(0, index === 2 ? 3 : index === 3 ? 4 : -2).reverse();
  return {
    els: [
      T(266, 38, headlines[index], "c", { bold: true }),
      PL([...bed, [493, 272], [34, 272]], { tone: "ink", fill: "muted" }),
      PL([...surfaces[index], ...wetBed], { tone: "b", fill: "b" }),
      PL(bed, { tone: "ink", open: true, bold: true }),
      L(34, 166, 420, 166, { tone: "ink", dash: true, thin: true }),
      T(433, 95, "Kıyı", "c", { bold: true }),
      T(210, 263, "Deniz tabanı", "c", { bold: true }),
      ...(index === 0 ? [A(157, 227, 157, 178, "a", { bold: true })] : []),
      ...(index === 1 ? [A(154, 116, 83, 116, "a", { bold: true }), A(252, 116, 323, 116, "a", { bold: true })] : []),
      ...(index === 2 ? [A(416, 213, 365, 213, "a", { bold: true })] : []),
      ...(index === 3 ? [A(408, 113, 445, 113, "a", { bold: true })] : []),
    ],
    readout: [tsunamiStages[index].detail],
  };
}

export const mebiTsunamiFigures = {
  [tsunamiTitle]: mk({
    caption: "Önce deniz tabanındaki hareketi, sonra yayılmayı aç. Son iki görünüm kıyıdaki iki olası ilk varışı karşılaştırır. Çizim ölçeksizdir.",
    alt: "Deniz ve eğimli kıyının yandan kesiti. Kesik çizgi ilk su seviyesidir. Basamaklar taban hareketini, dalganın yayılmasını, çekilmeyi ve yükselmeyi gösterir.",
    steps: tsunamiStages.map(({ label }) => label),
    h: 310,
    draw: (_, step) => tsunamiScene(step),
  }),
  [tsunamiDrawdownTitle]: mk({
    caption: "Bu örnekte dalga çukuru önce ulaşıyor. Su, ilk kıyı çizgisinden denize doğru çekiliyor.",
    alt: "Su, kesik çizgiyle gösterilen ilk düzeyin altına inmiş ve kıyının bir bölümü açıkta kalmış.",
    h: 310,
    draw: () => tsunamiScene(2),
  }),
  [tsunamiArrivalTitle]: mk({
    caption: "Bu örnekte dalga tepesi önce ulaşıyor. Su seviyesi ilk kıyı çizgisinin üstüne çıkabiliyor.",
    alt: "Su, kesik çizgiyle gösterilen ilk düzeyin üstüne çıkmış ve eğimli kıyıya ilerliyor.",
    h: 310,
    draw: () => tsunamiScene(3),
  }),
};
