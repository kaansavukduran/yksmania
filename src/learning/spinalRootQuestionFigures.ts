import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const spinalRootQuestionId = "f015-bio-sinir-sistemi-omurilik-3";
type Diagram = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;

function circuit(emphasized?: "sensory" | "motor"): Diagram {
  const sensory = emphasized === "sensory";
  const motor = emphasized === "motor";
  return {
    kind: "geometry",
    title: "Verilen omurilik devresi",
    alt: "Arka kökte duyu reseptöründen omuriliğe uzanan bir ok var. Ön kökte omurilik ile kas arasında çizginin koptuğu bir nokta işaretli.",
    caption: null,
    viewBox: [0, 0, 420, 470],
    circles: [
      { center: [314, 237], radius: 46 },
      { center: [92, 208], radius: 8 },
      { center: [92, 266], radius: 8 },
    ],
    segments: [
      { from: [102, 208], to: [276, 208], emphasis: sensory },
      { from: [263, 198], to: [276, 208], emphasis: sensory },
      { from: [263, 218], to: [276, 208], emphasis: sensory },
      { from: [276, 266], to: [205, 266], emphasis: motor },
      { from: [218, 256], to: [205, 266], emphasis: motor },
      { from: [218, 276], to: [205, 266], emphasis: motor },
      { from: [171, 266], to: [102, 266], dashed: true },
    ],
    points: [
      { at: [205, 266], open: true, emphasis: motor },
      { at: [171, 266], open: true, emphasis: motor },
    ],
    labels: [
      { at: [210, 77], text: "Arka kök", anchor: "middle" },
      { at: [92, 160], text: "Duyu", anchor: "middle" },
      { at: [288, 160], text: "Omurilik", anchor: "middle" },
      { at: [92, 347], text: "Kas", anchor: "middle" },
      { at: [288, 347], text: "Ön kök", anchor: "middle" },
      { at: [188, 432], text: "Kesik", anchor: "middle" },
    ],
  };
}

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "İki yolun başlangıcını ayır",
  alt: "Arka kök için duyu reseptöründen, ön kök için omurilikten başlayarak çizgiyi izle.",
  headers: ["Yol", "İzlemeye başla"],
  rows: [["Arka kök", "Duyu reseptörü"], ["Ön kök", "Omurilik"]],
};

const stepFigures: readonly SourceQuestionFigureSpec[] = [
  {
    ...circuit("sensory"),
    title: "Arka kökte duyu girişi",
    alt: "Vurgulu ok duyu reseptöründen omuriliğe kesintisiz uzanıyor.",
  },
  {
    ...circuit("motor"),
    title: "Ön kökte kesilen motor yol",
    alt: "Omurilikten çıkan vurgulu çizgi kasın önündeki kesikte sonlanıyor.",
  },
  {
    kind: "table",
    title: "Devrede iki ayrı sonuç",
    alt: "Duyu bilgisi omuriliğe ulaşır. İlgili motor komut kesik nedeniyle kasa ulaşamaz.",
    headers: ["İşlev", "Gösterilen devrede sonuç"],
    rows: [["Duyu girişi", "Omuriliğe ulaşabilir"], ["Motor çıkış", "İlgili kasa ulaşamaz"]],
  },
];

export const spinalRootQuestionFigures = { figure: circuit(), hintFigure, stepFigures };
