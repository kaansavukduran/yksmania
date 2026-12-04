import type { El } from "./figureKit";
import { A, C, L, S, T, lead, mk } from "./biologyFigures060Kit";

const views = [
  { label: "Enine kesit", detail: "C biçimli kıkırdak soluk borusunun açık kalmasına yardım eder. Arkadaki açık uçları düz kas birleştirir. İç yüzü epitel, dış bölümü bağ doku kaplar." },
  { label: "Mukusun yönü", detail: "Epitelin silleri mukusun yakaladığı parçacıkları yutağa doğru taşır. Havanın içeri gidişi ile mukusun taşınması ayrı hareketlerdir." },
];

export const trachealWallFigure = mk({
  caption: "Soluk borusunun duvarı ve mukus hareketini karşılaştıran nitel model.",
  alt: "Enine kesitte soluk borusu dairesel bir açıklık olarak görünür. Arkadaki düz kas kıkırdak uçlarını bağlar. İkinci görünümde hava okunun ters yönünde mukusun yutağa gidişi gösterilir.",
  h: 429,
  steps: views.map(({label}) => label),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 0) {
      els.push(
        C(232, 221, 120, { tone: "muted", fill: "muted", bold: true }),
        S([[178, 139],[143, 174],[137, 229],[168, 285],[232, 322],[298, 286],[326, 230],[317, 175],[287, 139]], { open: true, tone: "b", bold: true }),
        C(232, 220, 72, { tone: "c", fill: "c", bold: true }),
        L(178, 138, 287, 138, { tone: "warn", bold: true }),
        T(232, 221, "Hava yolu", "c", { bold: true }),
        ...lead(232, 138, 232, 50, "Düz kas", "warn", true),
        ...lead(307, 278, 350, 312, "Kıkırdak", "b", true),
        ...lead(295, 190, 343, 169, "Epitel", "c", true),
        ...lead(183, 107, 126, 80, "Bağ doku", "muted", true, "w"),
      );
    } else {
      els.push(
        L(125, 318, 405, 318, { tone: "b", bold: true }),
        L(125, 281, 405, 281, { tone: "c", bold: true }),
        A(382, 217, 128, 217, "warn", { bold: true }),
        A(128, 127, 382, 127, "a", { bold: true }),
        T(258, 96, "Hava akciğere", "c", { tone: "a", bold: true }),
        T(259, 186, "Mukus yutağa", "c", { tone: "warn", bold: true }),
        T(266, 360, "Silli epitel", "c", { tone: "b", bold: true }),
        C(239, 268, 6, { tone: "warn", fill: "warn" }),
        C(288, 263, 6, { tone: "warn", fill: "warn" }),
      );
      for (const x of [151, 183, 215, 247, 279, 311, 343, 375]) els.push(L(x, 316, x - 6, 289, { tone: "b", bold: true }));
    }
    return { els, readout: [views[step].detail] };
  },
});
