import { L, R, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const branches = [
  { parent: "Sinir sistemi", left: "Merkezî · MSS", right: "Çevresel · ÇSS", readout: "Sinir sisteminin iki ana bölümü merkezî ve çevresel sinir sistemidir." },
  { parent: "Merkezî bölüm", left: "Beyin", right: "Omurilik", readout: "MSS, beyin ile omurilikten oluşur. Çevreden gelen bilgiyi işler ve yanıt oluşturur." },
  { parent: "Çevresel bölüm", left: "Duyu", right: "Motor", readout: "ÇSS’nin duyu yolları merkeze, motor yolları merkezden hedefe sinyal taşır." },
  { parent: "Motor bölüm", left: "Somatik", right: "Otonom", readout: "Somatik motor yollar iskelet kasına, otonom motor yollar düz kas, kalp kası ve bezlere ulaşır." },
] as const;

export const nervousSystemMapFigure = mk({
  caption: "Şema her adımda bir üst başlık ve iki alt dal gösterir. Önce merkez ile çevreyi, sonra çevresel motor yolların hedeflerini ayır.",
  alt: "Sinir sistemi merkezî ve çevresel olarak ayrılır. Merkezî bölümde beyin ve omurilik var. Çevresel bölümde duyu ile motor yollar, motor bölümde somatik ile otonom yollar var.",
  h: 200,
  steps: branches.map(branch => branch.parent),
  draw: (_value, step) => {
    const branch = branches[step];
    const els: El[] = [
      R(155, 22, 365, 64, { tone: "a", fill: "a" }),
      T(260, 43, branch.parent, "c", { bold: true }),
      L(260, 64, 260, 92, { tone: "muted" }),
      L(133, 92, 387, 92, { tone: "muted" }),
      L(133, 92, 133, 124, { tone: "muted" }),
      L(387, 92, 387, 124, { tone: "muted" }),
      R(35, 124, 231, 168, { tone: "b", fill: "b" }),
      R(289, 124, 485, 168, { tone: "c", fill: "c" }),
      T(133, 146, branch.left, "c", { bold: true }),
      T(387, 146, branch.right, "c", { bold: true }),
    ];
    return { els, readout: [branch.readout] };
  },
});
