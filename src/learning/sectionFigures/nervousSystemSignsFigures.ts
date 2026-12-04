import { C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const parkinsonMotorExamplesFigure = mk({
  caption: "Özgün hareket şeması. Birinci adımda dinlenme titremesinin yeri, ikinci adımda kısa adımlı yürüyüş gösterilir.",
  alt: "İlk çizimde oturan kişinin elinin yanında küçük hareket izleri var. İkinci çizimde birbirine yakın yer izleri üzerinde yürüyen bir kişi var.",
  h: 287,
  steps: ["Dinlenme", "Yürüyüş"],
  draw: (_value, step) => {
    const els: El[] = step === 0
      ? [
          C(207, 59, 22, { tone: "ink", fill: "muted" }),
          L(208, 82, 207, 163, { tone: "ink", bold: true }),
          L(208, 109, 242, 141, { tone: "ink", bold: true }),
          L(242, 141, 278, 146, { tone: "ink", bold: true }),
          L(207, 163, 257, 170, { tone: "ink", bold: true }),
          L(257, 170, 257, 234, { tone: "ink", bold: true }),
          L(257, 234, 284, 234, { tone: "ink", bold: true }),
          L(185, 169, 225, 169, { tone: "muted", bold: true }),
          L(185, 169, 185, 238, { tone: "muted", bold: true }),
          S([[274, 133], [283, 123], [290, 133], [299, 123]], { open: true, tone: "warn", bold: true }),
          T(319, 128, "El titremesi", "e", { bold: true, tone: "warn" }),
        ]
      : [
          C(245, 57, 22, { tone: "ink", fill: "muted" }),
          L(238, 79, 211, 155, { tone: "ink", bold: true }),
          L(222, 126, 263, 147, { tone: "ink", bold: true }),
          L(211, 155, 238, 189, { tone: "ink", bold: true }),
          L(238, 189, 248, 231, { tone: "ink", bold: true }),
          L(211, 155, 203, 192, { tone: "ink", bold: true }),
          L(203, 192, 219, 230, { tone: "ink", bold: true }),
          L(213, 234, 231, 234, { tone: "a", bold: true }),
          L(244, 234, 264, 234, { tone: "a", bold: true }),
          L(228, 250, 247, 250, { tone: "a", bold: true }),
          T(280, 249, "Kısa adımlar", "e", { bold: true, tone: "a" }),
        ];
    return { els, readout: [step === 0
      ? "Dinlenme sırasında bir elde istemsiz titreme görülebilir."
      : "Yürüyüşte kısa adımlar veya harekete başlarken yavaşlama görülebilir."] };
  },
});

const amyloidFragments: [number, number][] = [[256, 74], [276, 63], [293, 76], [302, 58], [280, 87], [315, 81]];

export const alzheimerProteinLocationsFigure = mk({
  caption: "Özgün molekül konum şeması, ölçekli değil. Zar çizgisinin üstü hücre dışını, altı hücre içini gösterir.",
  alt: "Yatay hücre zarının dış tarafında noktalarla gösterilen amiloid parçaları ve kümeleri, iç tarafında kıvrımlı tau yumağı var.",
  h: 235,
  steps: ["Zardaki APP", "Hücre dışında amiloid", "Hücre içinde tau"],
  draw: (_value, step) => {
    const els: El[] = [
      R(48, 103, 484, 125, { tone: "muted", fill: "muted" }),
      T(61, 38, "Hücre dışı", "e", { bold: true }),
      T(61, 192, "Hücre içi", "e", { bold: true }),
      T(61, 114, "Hücre zarı", "e", { bold: true }),
    ];
    if (step === 0) {
      els.push(S([[252, 152], [240, 118], [260, 95], [239, 78], [260, 56]], { open: true, tone: "a", bold: true }));
      els.push(T(294, 81, "APP", "e", { bold: true, tone: "a" }));
    }
    if (step >= 1) {
      for (const [x, y] of amyloidFragments) els.push(C(x, y, 9, { tone: "warn", fill: "warn" }));
      els.push(T(342, 73, "Amiloid plak", "e", { tone: "warn", bold: true }));
    }
    if (step === 2) {
      els.push(S([[246, 175], [269, 154], [290, 175], [273, 196], [297, 202], [312, 162]], { open: true, tone: "b", bold: true }));
      els.push(T(342, 172, "Tau yumağı", "e", { tone: "b", bold: true }));
    }
    return { els, readout: [[
      "APP hücre zarında bulunan bir öncü proteindir.",
      "Beta-amiloid parçaları hücreler arasında kümelenebilir.",
      "Tau yumakları hücre içindedir. Amiloid plaklar zarın öte tarafında, hücreler arasındadır.",
    ][step]] };
  },
});
