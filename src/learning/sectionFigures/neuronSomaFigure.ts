import { A, C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const sites = [
  { name: "Çekirdek", x: 264, y: 190, detail: "DNA’nın büyük bölümü çekirdekte bulunur. Hücrenin üreteceği proteinler için gereken bilgi buradan okunur." },
  { name: "Nissl maddesi", x: 172, y: 142, detail: "Çizgiler granüllü endoplazmik retikulumu, küçük noktalar ribozomları temsil eder. Ribozomlar amino asitlerden protein üretir." },
  { name: "Golgi aygıtı", x: 354, y: 149, detail: "Golgi bazı proteinleri işler, ayırır ve gidecekleri yere göre paketler." },
  { name: "Mitokondri", x: 174, y: 244, detail: "Mitokondri ATP üretimine katkı verir. Nöron, taşımada ve iyon dağılımını korumada ATP kullanır." },
  { name: "Lizozom", x: 348, y: 246, detail: "Lizozom, hücrede parçalanacak maddeleri enzimleriyle ayrıştırmaya yardım eder." },
  { name: "Mikrotübüller", x: 392, y: 200, detail: "Bu ince hücre iskeleti yapıları boyunca protein ve organel gibi kargolar taşınabilir." },
] as const;

export const neuronSomaFigure = mk({
  caption: "Tipik bir nöron gövdesinin yakın görünüm modeli. Her yapı için etiketi seç ve okun gösterdiği yeri incele. Organel büyüklükleri görünürlük için değiştirilmiştir.",
  alt: "Nöron gövdesinde büyük çekirdek, ribozomlu granüllü ER kümeleri, katlı Golgi aygıtı, mitokondri ve küçük lizozom görülür. Paralel mikrotübüller aksona doğru uzanır. Ok seçilen yapıyı işaretler.",
  h: 333,
  steps: sites.map(({ name }) => name),
  draw: (_value, step) => {
    const site = sites[step];
    const els: El[] = [
      S([[144, 120], [213, 94], [314, 95], [398, 133], [430, 178], [500, 189], [502, 216], [419, 220], [399, 264], [315, 292], [214, 288], [149, 263], [108, 213], [53, 205], [35, 182], [111, 164]], { tone: "b", fill: "b", bold: true }),
      C(264, 190, 39, { tone: "a", fill: "a", bold: true }),
      C(258, 185, 12, { tone: "a", fill: "a" }),
      S([[139, 250], [151, 226], [192, 227], [205, 247], [184, 263], [149, 263]], { tone: "c", fill: "c", bold: true }),
      S([[153, 249], [163, 239], [173, 251], [184, 238], [194, 247]], { tone: "c", open: true }),
      C(348, 246, 15, { tone: "c", fill: "c", bold: true }),
      C(348, 246, 4, { tone: "c", fill: "c" }),
    ];
    for (let row = 0; row < 3; row++) {
      const y = 128 + 14 * row;
      els.push(L(147, y, 197, y, { tone: "a" }));
      for (const x of [155, 170, 185]) els.push(C(x, y - 5, 3, { tone: "a", fill: "a" }));
      const gy = 134 + 13 * row;
      els.push(S([[323, gy], [347, gy + 6], [376, gy]], { tone: "c", open: true, bold: true }));
      els.push(L(341, 191 + 9 * row, 480, 191 + 9 * row, { tone: "muted", thin: true }));
    }
    els.push(T(266, 40, site.name, "c", { bold: true, tone: "warn" }));
    els.push(A(266, 60, site.x, site.y - 11, "warn", { bold: true }));
    els.push(C(site.x, site.y, 7, { tone: "warn" }));
    return { els, readout: [site.detail] };
  },
});
