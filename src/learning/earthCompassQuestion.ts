import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
export const earthCompassQuestionId = "miknatislar-ve-manyetik-alan-q10";

function observation(resolved: boolean): Geometry {
  return {
    kind: "geometry",
    title: resolved ? "N ucunu çeken bölgenin kutup niteliği" : "Pusulanın coğrafi kuzey yakınına yönelmesi",
    alt: resolved
      ? "Coğrafi kuzey yakınındaki bölge pusulanın N ucunu çeker. Bu etkileşimde bölge S gibi davranır. Coğrafi referans ve iğne doğrultusu ayrıdır."
      : "Coğrafi kuzey doğrultusu kesik çizgiyle verildi. Pusulanın N ucu bu yönün yakınındaki işaretli bölgeye dönüyor. Bölgenin manyetik niteliği soruluyor.",
    viewBox: [0, 0, 336, 210],
    segments: [
      { from: [157, 143], to: [157, 62], dashed: true },
      { from: [152, 69], to: [157, 62], dashed: true },
      { from: [157, 62], to: [162, 69], dashed: true },
      { from: [140, 178], to: [157, 143] },
      { from: [157, 143], to: [176, 105], emphasis: true },
      { from: [167, 111], to: [176, 105], emphasis: true },
      { from: [176, 105], to: [177, 116], emphasis: true },
      { from: [185, 88], to: [196, 68], dashed: true },
    ],
    circles: [{ center: [157, 143], radius: 48 }],
    points: [{ at: [157, 143] }, { at: [199, 62], emphasis: true }],
    labels: [
      { at: [157, 42], text: "Coğrafi kuzey", anchor: "middle", size: 19 },
      { at: [209, 68], text: resolved ? "S gibi" : "Bu bölge", size: 19 },
      { at: [188, 120], text: "N", size: 20 },
      { at: [119, 176], text: "S", size: 20 },
    ],
  };
}

export const earthCompassQuestionFigures = {
  figure: observation(false),
  hintFigure: {
    kind: "table",
    title: "Coğrafi adı ve gözlemi ayır",
    alt: "Coğrafi ad kuzey. Pusulanın gözlenen ucu N. Bölgenin manyetik niteliğini çekim gözleminden belirle.",
    headers: ["Verilen", "Gözlem"],
    rows: [["Coğrafi konum", "Kuzey yakını"], ["Pusulanın dönen ucu", "N"]],
  },
  stepFigures: [
    { ...observation(false), title: "İğnenin N ucunun baktığı bölge" },
    observation(true),
    {
      kind: "table",
      title: "İki bilgiyi birlikte kontrol et",
      alt: "Bu çekimde bölge S gibi davranır. Coğrafi referans ve yerel manyetik yön çakışmak zorunda değildir.",
      headers: ["Değerlendirilen", "Sonuç"],
      rows: [["Manyetik çekim", "Bölge S gibi davranır"], ["Yönlerin ilişkisi", "Coğrafi ve manyetik yönler farklı olabilir"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
